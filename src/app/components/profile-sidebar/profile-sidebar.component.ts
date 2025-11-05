import { Component, Input, OnInit } from '@angular/core';
import { GitHubUser } from '../../models/user.model';

@Component({
  selector: 'app-profile-sidebar',
  templateUrl: './profile-sidebar.component.html',
  styleUrls: ['./profile-sidebar.component.css']
})
export class ProfileSidebarComponent implements OnInit {
  @Input() user: GitHubUser | null = null;

  ngOnInit() {
    console.log('User data:', this.user);
  }
}
