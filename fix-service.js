const fs = require('fs');
const path = 'c:\\Users\\Nitin Pandey\\Downloads\\Uptime.Ai Assignment\\src\\app\\services\\github.service.ts';

let content = fs.readFileSync(path, 'utf8');

// Replace the line
content = content.replace(
  /updated_at: '2024-10-29T12:00:00Z'/g,
  `updated_at: '2024-10-29T12:00:00Z',\n      html_url: \`https://github.com/\${username}\``
);

fs.writeFileSync(path, content);
console.log('File updated successfully!');
