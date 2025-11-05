const fs = require('fs');
const content = fs.readFileSync('c:\\Users\\Nitin Pandey\\Downloads\\Uptime.Ai Assignment\\src\\app\\services\\github.service.ts', 'utf8');
const lines = content.split('\n');
console.log('Total lines:', lines.length);
console.log('\n=== Lines 16-25 ===');
for(let i = 15; i < 25; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
