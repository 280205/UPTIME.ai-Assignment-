import { Component, OnInit } from '@angular/core';
import { GithubService } from './services/github.service';
import { GitHubUser } from './models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  user: GitHubUser | null = null;
  loading = true;
  error = false;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.loadUserProfile();
  }

  loadUserProfile() {
    this.githubService.getUserProfile('shreeramk').subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading user profile:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}
