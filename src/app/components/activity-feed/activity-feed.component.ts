import { Component, OnInit } from '@angular/core';
import { GithubService } from '../../services/github.service';
import { ActivityItem } from '../../models/user.model';

@Component({
  selector: 'app-activity-feed',
  templateUrl: './activity-feed.component.html',
  styleUrls: ['./activity-feed.component.css']
})
export class ActivityFeedComponent implements OnInit {
  activities: ActivityItem[] = [];
  currentYear = new Date().getFullYear();

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.loadActivityData();
  }

  loadActivityData() {
    // Mock activity data since GitHub doesn't provide this directly in REST API
    this.activities = [
      {
        type: 'created',
        repo: 'UptimeAI/uptime_ml',
        action: 'Created 56 commits in 11 repositories',
        date: 'October 2024'
      },
      {
        type: 'pullrequest',
        repo: 'UptimeAI/uptime_ml_encrypted',
        action: 'Opened 29 pull requests in 5 repositories',
        date: 'October 2024',
        count: 29
      },
      {
        type: 'issues',
        repo: 'UptimeAI/uptime_server',
        action: 'Opened 5 issues in 3 repositories',
        date: 'September 2024',
        count: 5
      },
      {
        type: 'pullrequest',
        repo: 'UptimeAI/uptime_engine',
        action: 'Opened 15 pull requests in 3 repositories',
        date: 'August 2024',
        count: 15
      }
    ];
  }

  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'created': 'fas fa-book',
      'pullrequest': 'fas fa-code-branch',
      'issues': 'fas fa-exclamation-circle',
      'merged': 'fas fa-check',
      'review': 'fas fa-comment-dots'
    };
    return icons[type] || 'fas fa-circle';
  }
}
