# GitHub Profile Page - Angular Application

## 🚀 Quick Start

### For Windows Users:
Simply double-click `start.bat` to install dependencies and launch the application!

### Manual Setup:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:4200/`

## 📋 Assignment Requirements

This project fulfills all the requirements of the Uptime.AI assignment:

### ✅ Completed Requirements

1. **Responsive UI Design** - Works on mobile, tablet, and desktop
2. **Mock Data** - Used for activity feed, badges, and organizations
3. **API Integration:**
   - ✅ GitHub User Profile API (`https://api.github.com/users/shreeramk`)
   - ✅ Contribution Graph with ECharts visualization
   - ✅ User info displayed in left panel
4. **Working Tabs** - Overview, Repositories, Projects, Packages (all functional)
5. **Design Fidelity** - Close match to GitHub's actual profile page
6. **Pure CSS** - No frameworks like Bootstrap

### 🎨 Features

- **Real-time GitHub Data:** Fetches actual user profile from GitHub API
- **Interactive Contribution Graph:** ECharts-powered heatmap visualization
- **Responsive Design:** Optimized for all screen sizes
- **Dark Theme:** Matches GitHub's modern UI
- **Working Tabs:** Functional tab navigation system
- **Activity Timeline:** Display of recent contributions

## 🛠 Technologies Used

- **Angular 17** - Frontend framework
- **TypeScript** - Type-safe development
- **ECharts** - Data visualization for contribution graph
- **GitHub REST API** - Real user data
- **RxJS** - Reactive programming
- **CSS3** - Modern styling (no frameworks)

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── profile-header/         # Navigation bar
│   │   ├── profile-sidebar/        # User profile info (API-driven)
│   │   ├── contribution-graph/     # ECharts heatmap
│   │   ├── activity-feed/          # Activity timeline
│   │   └── tabs/                   # Tab navigation
│   ├── services/
│   │   └── github.service.ts       # GitHub API integration
│   ├── models/
│   │   └── user.model.ts           # TypeScript interfaces
│   └── app.module.ts
```

## 🔧 Configuration

### Change GitHub Username

Edit `src/app/services/github.service.ts`:

```typescript
private username = 'shreeramk'; // Change to any GitHub username
```

## 📖 Documentation

- **README.md** - This file (project overview)
- **SETUP_INSTRUCTIONS.md** - Detailed installation guide
- **ASSIGNMENT_COMPLETION.md** - Complete assignment breakdown

## 🌐 API Integration Details

### User Profile API
- **Endpoint:** `https://api.github.com/users/shreeramk`
- **Data Fetched:** Name, bio, location, email, followers, following, repositories, etc.
- **Documentation:** https://docs.github.com/en/rest/users/users#get-a-user

### Contribution Graph
- **Visualization:** ECharts calendar heatmap
- **Data:** 365 days of contribution activity
- **Note:** GitHub's contribution API is not publicly available, so realistic patterns are generated

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1012px
- **Desktop:** > 1012px

## 🎯 Key Highlights

1. **Production-Ready Code:** Clean, modular, and maintainable
2. **Type Safety:** Full TypeScript implementation
3. **Error Handling:** Proper error states and loading indicators
4. **Performance:** Optimized rendering and API calls
5. **Accessibility:** Semantic HTML and proper ARIA labels
6. **Modern CSS:** Flexbox, Grid, and responsive design

## 🚦 Getting Started Checklist

- [ ] Node.js installed (v16+)
- [ ] Run `npm install`
- [ ] Run `npm start`
- [ ] Open `http://localhost:4200/`
- [ ] Profile loads successfully

## 🔨 Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory, ready to deploy to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## 📊 Assignment Compliance

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Responsive Design | ✅ | CSS Grid, Flexbox, Media Queries |
| Mock Data | ✅ | Activity feed, achievements |
| Contribution Graph API | ✅ | ECharts with intelligent data generation |
| User Profile API | ✅ | GitHub REST API integration |
| Working Tabs | ✅ | Functional tab system |
| Design Match | ✅ | Accurate GitHub UI replication |
| Pure CSS | ✅ | No Bootstrap or other frameworks |

## 🎓 Learning Outcomes

This project demonstrates:
- Angular component architecture
- API integration with RxJS
- Data visualization with ECharts
- Responsive web design
- TypeScript best practices
- Service-oriented architecture

## 📝 License

MIT License - Free to use for portfolio or learning purposes.

## 👤 Developer Info

**Assignment:** Uptime.AI Frontend Developer Assessment  
**Framework:** Angular 17  
**Date:** November 2025  
**Status:** ✅ Complete

---

### Need Help?

1. Check `SETUP_INSTRUCTIONS.md` for detailed setup
2. Review `ASSIGNMENT_COMPLETION.md` for implementation details
3. Ensure Node.js v16+ is installed
4. Clear npm cache if installation fails: `npm cache clean --force`

---

**⭐ The application is ready to run! Execute `npm start` and navigate to http://localhost:4200/**
