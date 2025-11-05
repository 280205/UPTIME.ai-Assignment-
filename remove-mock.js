const fs = require('fs');
const path = 'c:\\Users\\Nitin Pandey\\Downloads\\Uptime.Ai Assignment\\src\\app\\services\\github.service.ts';

let content = fs.readFileSync(path, 'utf8');

// Remove the mock data fallback in getUserProfile
content = content.replace(
  /catchError\(\(error\) => \{\s*console\.error\('GitHub API Error:', error\);\s*\/\/ Return mock data as fallback\s*return of\(this\.getMockUserProfile\(user\)\);\s*\}\)/gs,
  'catchError(this.handleError)'
);

// Remove the getMockUserProfile method entirely
content = content.replace(
  /private getMockUserProfile\(username: string\): GitHubUser \{[\s\S]*?\n  \}\n\}/,
  '}'
);

fs.writeFileSync(path, content);
console.log('Mock data removed! API will now fetch real data.');
