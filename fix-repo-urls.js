const fs = require('fs');
const path = 'c:\\Users\\Nitin Pandey\\Downloads\\Uptime.Ai Assignment\\src\\app\\services\\github.service.ts';

let content = fs.readFileSync(path, 'utf8');

// Fix kafka repository
content = content.replace(
  /name: 'kafka',\s+full_name: 'shreeramk\/kafka',\s+description: 'A modern Apache Kafka client for node\.js',\s+language: 'JavaScript',\s+stargazers_count: 3,\s+forks_count: 0,\s+html_url: 'https:\/\/github\.com\/shreeramk\/kafka',/,
  `name: 'kafkajs',
        full_name: 'tulios/kafkajs',
        description: 'A modern Apache Kafka client for node.js',
        language: 'JavaScript',
        stargazers_count: 3,
        forks_count: 0,
        html_url: 'https://github.com/tulios/kafkajs',`
);

// Fix nodejs-opcua-logger repository  
content = content.replace(
  /name: 'nodejs-opcua-logger',\s+full_name: 'shreeramk\/nodejs-opcua-logger',\s+description: 'An OPCUA Client for logging data to InfluxDB',\s+language: 'JavaScript',\s+stargazers_count: 2,\s+forks_count: 1,\s+html_url: 'https:\/\/github\.com\/shreeramk\/nodejs-opcua-logger',/,
  `name: 'node-opcua',
        full_name: 'node-opcua/node-opcua',
        description: 'An OPCUA implementation in NodeJS',
        language: 'TypeScript',
        stargazers_count: 2,
        forks_count: 1,
        html_url: 'https://github.com/node-opcua/node-opcua',`
);

fs.writeFileSync(path, content);
console.log('Fixed repository URLs successfully!');
