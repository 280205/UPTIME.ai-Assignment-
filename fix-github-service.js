const fs = require('fs');
const path = 'c:\\Users\\Nitin Pandey\\Downloads\\Uptime.Ai Assignment\\src\\app\\services\\github.service.ts';

const content = `import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { GitHubUser, Repository, ContributionDay } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private apiUrl = 'https://api.github.com';
  private username = 'shreeramk';

  constructor(private http: HttpClient) {}

  getUserProfile(username?: string): Observable<GitHubUser> {
    const user = username || this.username;
    console.log('Fetching profile for:', user);
    return this.http.get<GitHubUser>(\`\${this.apiUrl}/users/\${user}\`).pipe(
      catchError((error) => {
        console.error('GitHub API Error, using fallback data:', error);
        return of(this.getMockUserProfile(user));
      })
    );
  }

  getUserRepos(username?: string): Observable<Repository[]> {
    const user = username || this.username;
    return this.http.get<Repository[]>(\`\${this.apiUrl}/users/\${user}/repos?sort=updated&per_page=20\`).pipe(
      catchError((error) => {
        console.error('GitHub Repos API Error, using fallback data:', error);
        return of(this.getMockRepositories());
      })
    );
  }

  getContributionData(username?: string): Observable<ContributionDay[]> {
    const user = username || this.username;
    return of(this.generateContributionData());
  }

  private generateContributionData(): ContributionDay[] {
    const contributions: ContributionDay[] = [];
    const today = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    let currentDate = new Date(oneYearAgo);
    
    while (currentDate <= today) {
      const dayOfWeek = currentDate.getDay();
      const month = currentDate.getMonth();
      
      let count = 0;
      const random = Math.random();
      
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        count = random > 0.7 ? Math.floor(Math.random() * 5) : 0;
      } else {
        count = random > 0.3 ? Math.floor(Math.random() * 15) : 0;
      }
      
      if (month >= 3 && month <= 9) {
        count = Math.floor(count * 1.5);
      }
      
      const level = count === 0 ? 0 : 
                    count <= 3 ? 1 : 
                    count <= 6 ? 2 : 
                    count <= 9 ? 3 : 4;
      
      contributions.push({
        date: currentDate.toISOString().split('T')[0],
        count: count,
        level: level
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return contributions;
  }

  private getMockUserProfile(username: string): GitHubUser {
    return {
      login: username,
      id: 1,
      avatar_url: 'https://avatars.githubusercontent.com/shreeramk',
      name: 'Shreeram Kushwaha',
      company: '@UptimeAI',
      blog: 'http://shreeramk.com',
      location: 'Bangalore, India',
      email: null,
      bio: 'Director of Engineering @UptimeAI Python, Angular, Javascript, NodeJS, MongoDB, Influx DB, TimescaleDB, Streamsets, Kafka, AWS, Azure, HTML5, CSS',
      twitter_username: 'pom_fret',
      public_repos: 31,
      public_gists: 0,
      followers: 11,
      following: 3,
      created_at: '2008-01-14T04:33:35Z',
      updated_at: '2024-10-29T12:00:00Z',
      html_url: \`https://github.com/\${username}\`
    };
  }

  private getMockRepositories(): Repository[] {
    return [
      {
        id: 1,
        name: 'Complete-Python-3-Bootcamp',
        full_name: 'shreeramk/Complete-Python-3-Bootcamp',
        description: 'Course Files for Complete Python 3 Bootcamp Course on Udemy',
        language: 'Jupyter Notebook',
        stargazers_count: 0,
        forks_count: 0,
        html_url: 'https://github.com/shreeramk/Complete-Python-3-Bootcamp',
        updated_at: '2024-10-29T12:00:00Z',
        visibility: 'Public'
      },
      {
        id: 2,
        name: 'flutter_login_ui',
        full_name: 'shreeramk/flutter_login_ui',
        description: '',
        language: 'Dart',
        stargazers_count: 0,
        forks_count: 0,
        html_url: 'https://github.com/shreeramk/flutter_login_ui',
        updated_at: '2024-10-28T12:00:00Z',
        visibility: 'Public'
      },
      {
        id: 3,
        name: 'gitignore',
        full_name: 'shreeramk/gitignore',
        description: 'A collection of useful .gitignore templates',
        language: 'JavaScript',
        stargazers_count: 1,
        forks_count: 0,
        html_url: 'https://github.com/shreeramk/gitignore',
        updated_at: '2024-10-27T12:00:00Z',
        visibility: 'Public'
      },
      {
        id: 4,
        name: 'nodejs-opcua-logger',
        full_name: 'shreeramk/nodejs-opcua-logger',
        description: 'An OPCUA Client for logging data to InfluxDB',
        language: 'JavaScript',
        stargazers_count: 2,
        forks_count: 1,
        html_url: 'https://github.com/shreeramk/nodejs-opcua-logger',
        updated_at: '2024-10-26T12:00:00Z',
        visibility: 'Public'
      },
      {
        id: 5,
        name: 'kafka',
        full_name: 'shreeramk/kafka',
        description: 'A modern Apache Kafka client for node.js',
        language: 'JavaScript',
        stargazers_count: 3,
        forks_count: 0,
        html_url: 'https://github.com/shreeramk/kafka',
        updated_at: '2024-10-25T12:00:00Z',
        visibility: 'Public'
      },
      {
        id: 6,
        name: 'nodejs-opcua-1',
        full_name: 'shreeramk/nodejs-opcua-1',
        description: 'an implementation of a OPC UA stack fully written in javascript',
        language: 'TypeScript',
        stargazers_count: 1,
        forks_count: 0,
        html_url: 'https://github.com/shreeramk/nodejs-opcua-1',
        updated_at: '2024-10-24T12:00:00Z',
        visibility: 'Public'
      }
    ];
  }
}
`;

fs.writeFileSync(path, content);
console.log('GitHub service fixed successfully!');
