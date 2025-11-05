import { Component, OnInit } from '@angular/core';
import { GithubService } from '../../services/github.service';
import { Repository } from '../../models/user.model';

@Component({
  selector: 'app-popular-repos',
  templateUrl: './popular-repos.component.html',
  styleUrls: ['./popular-repos.component.css']
})
export class PopularReposComponent implements OnInit {
  repositories: Repository[] = [];
  loading = true;

  constructor(private githubService: GithubService) {}

  ngOnInit(): void {
    this.githubService.getUserRepos().subscribe({
      next: (repos) => {
        // Sort by stars and take top 6
        this.repositories = repos
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading repositories:', error);
        this.loading = false;
      }
    });
  }

  getLanguageColor(language: string): string {
    const colors: { [key: string]: string } = {
      'JavaScript': '#f1e05a',
      'TypeScript': '#3178c6',
      'Python': '#3572A5',
      'Java': '#b07219',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'Jupyter Notebook': '#DA5B0B',
      'Dart': '#00B4AB'
    };
    return colors[language] || '#8b949e';
  }
}
