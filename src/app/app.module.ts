import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { NgxEchartsModule } from 'ngx-echarts';

import { AppComponent } from './app.component';
import { ProfileHeaderComponent } from './components/profile-header/profile-header.component';
import { ProfileSidebarComponent } from './components/profile-sidebar/profile-sidebar.component';
import { ContributionGraphComponent } from './components/contribution-graph/contribution-graph.component';
import { ActivityFeedComponent } from './components/activity-feed/activity-feed.component';
import { TabsComponent } from './components/tabs/tabs.component';
import { PopularReposComponent } from './components/popular-repos/popular-repos.component';

@NgModule({
  declarations: [
    AppComponent,
    ProfileHeaderComponent,
    ProfileSidebarComponent,
    ContributionGraphComponent,
    ActivityFeedComponent,
    TabsComponent,
    PopularReposComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts')
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
