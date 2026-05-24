const fs = require('fs');
const content = fs.readFileSync('editor.js', 'utf8');

// The HTML builder is in editor.js. We can load it and generate a quiz.
// Or wait, editor.js is a client-side script. Let's just create test_quiz.html using the same logic.

const PLAYER_CSS = content.match(/var PLAYER_CSS="([^"]+)"/)[1].replace(/\\n/g, '\n');
const PLAYER_JS = content.match(/var PLAYER_JS="([^"]+)"/)[1].replace(/\\n/g, '\n').replace(/\\u([0-9a-fA-F]{4})/g, (m, c) => String.fromCharCode(parseInt(c, 16)));
const FAV_B64 = content.match(/var FAV_B64="([^"]+)"/)[1];

const qs = [{id:'test1', type:'code', text:'Test C#', lang:'csharp', starterCode:'using System; class Program { static void Main() { Console.WriteLine("Test OK"); } }', expectedOutput:'Test OK'}];
const cfg = {askname:false, defaultName:'', timer:false, score:true, allowretry:true, shuffle:false};

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Test Quiz</title>
<style>
${PLAYER_CSS}
</style>
</head>
<body>
<div id="w">
<div class="qz-header"><div class="qz-title">Test Quiz</div></div>
<div id="screen-start" style="display:none"></div>
<div id="screen-quiz" style="display:block">
  <div class="topbar"><div class="pb"><div class="pbf" id="pb"></div></div></div>
  <div id="qa"></div>
</div>
<div id="screen-result"></div>
</div>
<script>
var RAW=${JSON.stringify(qs)};
var CFG=${JSON.stringify(cfg)};
${PLAYER_JS}
</script>
</body>
</html>`;

fs.writeFileSync('test_quiz.html', html);
