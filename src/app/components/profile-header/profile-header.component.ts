import { Component, Input } from '@angular/core';
import { GitHubUser } from '../../models/user.model';

@Component({
  selector: 'app-profile-header',
  templateUrl: './profile-header.component.html',
  styleUrls: ['./profile-header.component.css']
})
export class ProfileHeaderComponent {
  @Input() user: GitHubUser | null = null;
}
