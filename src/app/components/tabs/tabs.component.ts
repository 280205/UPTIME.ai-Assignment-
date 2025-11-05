import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css']
})
export class TabsComponent {
  activeTab = 'overview';
  
  tabs = [
    { id: 'overview', label: 'Overview', icon: 'fas fa-book' },
    { id: 'repositories', label: 'Repositories', icon: 'fas fa-book-open', count: 31 },
    { id: 'projects', label: 'Projects', icon: 'fas fa-project-diagram', count: 0 },
    { id: 'packages', label: 'Packages', icon: 'fas fa-box', count: 0 },
    { id: 'stars', label: 'Stars', icon: 'fas fa-star', count: 6 }
  ];

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }
}
