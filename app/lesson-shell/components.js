'use strict';
/* Shared, immutable lesson UI fragments. Runtime-specific IDs remain unchanged. */
window.EDU_SHELL_COMPONENTS=Object.freeze({
 header:"<header><a href=\"../../index.html\">← Kitaplık</a><h1 id=\"title\"></h1><p id=\"source\"></p><nav id=\"nav\"></nav>",
 goal:"<section><h2>Kazanım</h2><p id=\"goal\"></p><p id=\"bridge\"></p></section>",
 assessment:"<section><h2>Öğrenmeni değerlendir</h2><p id=\"score\" aria-live=\"polite\"></p><div id=\"quiz\"></div><div id=\"extra\"></div><label for=\"note\" id=\"noteLabel\"></label><textarea id=\"note\" maxlength=\"4000\"></textarea><p id=\"saveStatus\" role=\"status\"></p><button id=\"backup\">JSON yedeği al</button><label>Yedekten aç <input id=\"import\" type=\"file\" accept=\".json,application/json\"></label></section>"
});
