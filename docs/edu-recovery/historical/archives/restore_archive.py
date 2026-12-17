#!/usr/bin/env python3
"""Restore byte-identical extracted files from the versioned EDU archive manifest.
Requires Python 3 (developer-side tool). No network calls and no source modifications.
Original ZIP compression, metadata and entry order are not reproduced.
"""
import argparse
import base64
import hashlib
import json
from pathlib import Path, PurePosixPath
import subprocess
import tempfile
import sys

def digest(data):
    return hashlib.sha256(data).hexdigest()

def git_blob(data):
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\x00' + data).hexdigest()

def checked(data, record):
    if len(data) != record['bytes'] or digest(data) != record['sha256'] or git_blob(data) != record['gitBlob']:
        raise ValueError('Byte identity mismatch: ' + record.get('path', record['source']))
    return data

def safe(root, path):
    p = PurePosixPath(path)
    if p.is_absolute() or '..' in p.parts or '\\' in path or ':' in path:
        raise ValueError('Unsafe archive path: ' + path)
    result = root.joinpath(*p.parts)
    if not result.resolve().is_relative_to(root.resolve()):
        raise ValueError('Path escapes root: ' + path)
    return result

def source(root, row):
    path = safe(root, row['source'])
    try:
        return checked(path.read_bytes(), row)
    except (OSError, ValueError):
        if not row.get('sourceCommit'):
            raise
    # The immutable base commit permits exact recovery if an active path was superseded.
    result = subprocess.run(['git', '-C', str(root), 'show', row['sourceCommit'] + ':' + row['source']],
                            check=True, capture_output=True)
    return checked(result.stdout, row)

def recover(root, row):
    if row['kind'] != 'reconstruct_exact':
        return source(root, row)
    data = safe(root, row['source']).read_bytes()
    if digest(data) != row['templateSHA256']:
        raise ValueError('Template identity mismatch: ' + row['source'])
    for asset in row['replacements']:
        marker = asset['marker'].encode('ascii')
        if data.count(marker) != 1:
            raise ValueError('Missing or duplicate placeholder: ' + asset['marker'])
        data = data.replace(marker, base64.b64encode(source(root, asset)), 1)
    return checked(data, row)

def restore(root, manifest, version, dest):
    if dest.exists():
        raise FileExistsError('Destination already exists; nothing overwritten: ' + str(dest))
    dest.parent.mkdir(parents=True, exist_ok=True)
    rows = manifest['archives'][version]['files']
    with tempfile.TemporaryDirectory(prefix='.edu-restore-', dir=str(dest.parent)) as temp:
        candidate = Path(temp) / 'contents'
        candidate.mkdir()
        for row in rows:
            path = safe(candidate, row['path'])
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(recover(root, row))
        if dest.exists():
            raise FileExistsError('Destination appeared during restoration')
        candidate.rename(dest)
    print(f'{version}: {len(rows)}/{len(rows)} exact file contents restored.')

def main():
    here = Path(__file__).resolve().parent
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('version', choices=['V20','V28','V29'])
    p.add_argument('destination', type=Path)
    p.add_argument('--repo', type=Path, default=here.parents[3])
    p.add_argument('--manifest', type=Path, default=here/'ARCHIVE_MANIFEST_V20_V28_V29.json')
    a = p.parse_args()
    restore(a.repo.resolve(), json.loads(a.manifest.read_text(encoding='utf-8')), a.version, a.destination.resolve())

if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, subprocess.CalledProcessError) as e:
        sys.exit(str(e))
