const fs = require('fs');
const path = 'E:\\Carlos\\package.json';
const b = fs.readFileSync(path);
if (b.length >= 3 && b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF) {
  fs.writeFileSync(path, b.slice(3));
  console.log('BOM stripped from package.json');
} else {
  console.log('No BOM found or file too short');
}