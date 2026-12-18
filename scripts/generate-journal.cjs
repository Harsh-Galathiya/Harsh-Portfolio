const fs = require('node:fs');
const path = require('node:path');
const directory = path.join('content', 'posts');
const sources = Object.fromEntries(fs.readdirSync(directory).filter(file => file.endsWith('.mdx')).sort().map(file => [file.slice(0, -4), fs.readFileSync(path.join(directory, file), 'utf8')]));
const output = JSON.stringify(sources, null, 2) + '\n';
const target = path.join('content', 'journal.generated.json');
if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== output) fs.writeFileSync(target, output);
console.log(`Bundled ${Object.keys(sources).length} journal articles for the server runtime.`);
