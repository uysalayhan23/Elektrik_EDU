#!/usr/bin/env python3
"""Recover earlier EDU archive file contents; no historical code is executed."""
import argparse
import json
from pathlib import Path
from restore_archive import restore

def main():
    here = Path(__file__).resolve().parent
    m = json.loads((here/'EARLIER_ARCHIVE_MANIFEST.json').read_text(encoding='utf-8'))
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('archive', nargs='?', choices=m['archives'].keys())
    p.add_argument('destination', nargs='?', type=Path)
    p.add_argument('--repo', type=Path, default=here.parents[3])
    p.add_argument('--list', action='store_true')
    a = p.parse_args()
    if a.list:
        for key, row in m['archives'].items():
            print(key, len(row['files']))
        return
    if not a.archive or a.destination is None:
        p.error('Specify archive and new destination, or --list.')
    record = m['archives'][a.archive]
    expanded = {**record, 'files': [
        {**m['blobs'][item['gitBlob']], 'path': item['path']}
        for item in record['files']
    ]}
    restore(a.repo.resolve(), {'archives': {a.archive: expanded}}, a.archive, a.destination.resolve())
if __name__ == '__main__':
    main()
