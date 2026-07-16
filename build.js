const fs = require('fs');
fs.mkdirSync('dist', {recursive: true});
fs.writeFileSync('dist/index.html', '<!doctype html><h1>pr5690 static build ok</h1>');
console.log('built static sample');
