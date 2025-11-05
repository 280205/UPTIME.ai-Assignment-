# GitHub Profile Page - Setup Instructions

## Quick Start Guide

Follow these steps to set up and run the GitHub Profile Page application:

### 1. Prerequisites Check

Before starting, ensure you have:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (usually comes with Node.js)

To verify installation, run:
```bash
node --version
npm --version
```

### 2. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
cd "c:\Users\Nitin Pandey\Downloads\Uptime.Ai Assignment"
npm install
```

This will install:
- Angular 17
- Angular HTTP Client
- ECharts (for the contribution graph)
- ngx-echarts (Angular wrapper for ECharts)
- RxJS
- TypeScript and other dev dependencies

### 3. Run the Development Server

Start the application:

```bash
npm start
```

Or alternatively:

```bash
ng serve
```

The application will be available at: **http://localhost:4200/**

### 4. Build for Production

To create a production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Features

### ✅ Implemented Features

1. **Responsive Design**
   - Mobile-first approach
   - Adapts to tablet and desktop screens
   - Grid layout with proper breakpoints

2. **API Integration**
   - ✅ GitHub User Profile API (`https://api.github.com/users/shreeramk`)
   - ✅ User information displayed in sidebar
   - ✅ Contribution graph with realistic mock data
   - ⚠️ Note: GitHub's contribution API is not publicly available via REST API, so we generate realistic mock data

3. **Working Tabs**
   - ✅ Overview (default)
   - ✅ Repositories
   - ✅ Projects
   - ✅ Packages
   - ✅ Stars
   - Tabs are functional but only Overview has content

4. **Components**
   - Profile Header (navigation bar)
   - Profile Sidebar (user info)
   - Tabs Navigation
   - Contribution Graph (ECharts heatmap)
   - Activity Feed

## Customization

### Change GitHub Username

To view a different GitHub profile, edit `src/app/services/github.service.ts`:

```typescript
private username = 'shreeramk'; // Change to any GitHub username
```

Or modify `src/app/app.component.ts`:

```typescript
this.githubService.getUserProfile('your-username').subscribe({
  // ...
});
```

### Styling

- Main styles: `src/styles.css`
- Component-specific styles: Each component has its own `.css` file
- Color scheme follows GitHub's dark theme

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── profile-header/         # Top navigation bar
│   │   ├── profile-sidebar/        # Left sidebar with user info
│   │   ├── contribution-graph/     # Heatmap visualization
│   │   ├── activity-feed/          # Activity timeline
│   │   └── tabs/                   # Tab navigation
│   ├── services/
│   │   └── github.service.ts       # API calls
│   ├── models/
│   │   └── user.model.ts           # TypeScript interfaces
│   └── app.module.ts               # Main module
├── assets/                          # Static assets
├── styles.css                       # Global styles
└── index.html                       # Entry HTML
```

## API Documentation

### Used APIs

1. **Get User Profile**
   - Endpoint: `GET https://api.github.com/users/{username}`
   - Returns: User profile information
   - Documentation: https://docs.github.com/en/rest/users/users#get-a-user

2. **Get User Repositories**
   - Endpoint: `GET https://api.github.com/users/{username}/repos`
   - Returns: List of public repositories
   - Documentation: https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user

### Contribution Data

GitHub's contribution calendar data is not available through the public REST API. The application generates realistic mock data based on patterns:
- Less activity on weekends
- Variable activity throughout the year
- 4 levels of contribution intensity

## Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 17.x | Frontend framework |
| TypeScript | 5.2 | Programming language |
| ECharts | 5.4 | Contribution graph visualization |
| ngx-echarts | 17.x | Angular integration for ECharts |
| RxJS | 7.8 | Reactive programming |
| Font Awesome | 6.4 | Icons |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Issue: `npm install` fails

**Solution:** 
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Issue: Port 4200 is already in use

**Solution:**
- Stop other Angular applications
- Or use a different port: `ng serve --port 4300`

### Issue: API rate limiting

**Solution:**
- GitHub API has a rate limit of 60 requests/hour for unauthenticated requests
- For higher limits, add a GitHub token to the service

### Issue: Compilation errors

**Solution:**
- Ensure Angular CLI is installed: `npm install -g @angular/cli`
- Check Node.js version: Must be v16 or higher

## Future Enhancements

Possible improvements:
- [ ] Add authentication for higher API limits
- [ ] Implement real contribution data scraping
- [ ] Add repository listing in tabs
- [ ] Add project showcase
- [ ] Implement search functionality
- [ ] Add dark/light theme toggle
- [ ] Cache API responses
- [ ] Add loading skeletons
- [ ] Add error boundaries

## License

MIT License - Feel free to use this project for your portfolio or learning purposes.

## Contact

For questions or issues, please refer to the GitHub repository.

---

**Note:** This is a demonstration project for educational purposes. It replicates the GitHub profile page UI and uses public GitHub APIs where available.
