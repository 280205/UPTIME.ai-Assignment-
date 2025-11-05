# 🚀 GETTING STARTED - Quick Visual Guide

## Prerequisites Check ✅

Before you begin, ensure you have:

### 1. Node.js Installed
```bash
# Check if Node.js is installed
node --version

# Should show something like: v16.x.x or higher
```

**Don't have Node.js?**
- Download from: https://nodejs.org/
- Install the LTS (Long Term Support) version
- Restart your terminal after installation

### 2. npm Installed (comes with Node.js)
```bash
# Check if npm is installed
npm --version

# Should show something like: 8.x.x or higher
```

---

## 🎯 Three Ways to Get Started

### Option 1: Quick Start (Easiest) ⚡
**For Windows Users:**

1. Open the project folder:
   ```
   c:\Users\Nitin Pandey\Downloads\Uptime.Ai Assignment
   ```

2. Double-click on:
   ```
   start.bat
   ```

3. Wait for installation and automatic browser opening

4. That's it! ✅

---

### Option 2: Command Line (Recommended) 💻

**Step 1:** Open Command Prompt (cmd)
```bash
# Press Win + R
# Type: cmd
# Press Enter
```

**Step 2:** Navigate to project folder
```bash
cd "c:\Users\Nitin Pandey\Downloads\Uptime.Ai Assignment"
```

**Step 3:** Install dependencies
```bash
npm install
```
*This will take 2-3 minutes*

**Step 4:** Start the development server
```bash
npm start
```
*Server will start on port 4200*

**Step 5:** Open your browser
```
http://localhost:4200/
```

---

### Option 3: VS Code (For Developers) 🔧

**Step 1:** Open VS Code

**Step 2:** Open project folder
- File → Open Folder
- Select: `c:\Users\Nitin Pandey\Downloads\Uptime.Ai Assignment`

**Step 3:** Open integrated terminal
- View → Terminal (or Ctrl + `)

**Step 4:** Install dependencies
```bash
npm install
```

**Step 5:** Start development server
```bash
npm start
```

**Step 6:** Click the link in terminal
```
http://localhost:4200/
```

---

## 📊 Installation Timeline

```
Start Installation
      │
      ├─ (0-10 sec)  Reading package.json
      │
      ├─ (10-60 sec) Downloading packages
      │              - Angular core packages
      │              - ECharts library
      │              - TypeScript compiler
      │              - Development tools
      │
      ├─ (60-120 sec) Installing dependencies
      │               - Resolving package versions
      │               - Building native modules
      │
      └─ (120-180 sec) ✅ Installation Complete!
                       Ready to start!
```

---

## 🎬 What Happens When You Run `npm start`

```
1. Angular CLI starts
   ↓
2. TypeScript compilation begins
   ↓
3. Webpack bundles the application
   ↓
4. Development server starts on port 4200
   ↓
5. Browser automatically opens (sometimes)
   ↓
6. Application loads
   ↓
7. GitHub API call is made
   ↓
8. User profile data is fetched
   ↓
9. Contribution graph is rendered
   ↓
10. ✅ Application Ready!
```

---

## 📱 First Time Loading

### What You Should See:

1. **Loading Screen** (2-3 seconds)
   ```
   [Spinner Animation]
   Loading profile...
   ```

2. **Profile Appears**
   - Navigation bar at top
   - User avatar and info on left
   - Contribution graph in center
   - Activity feed below

3. **Interactive Elements**
   - Tabs are clickable
   - Hover over contribution squares
   - Scroll through activities

---

## 🔍 Troubleshooting Guide

### Problem 1: `npm` command not found

**Solution:**
```bash
# Install Node.js from nodejs.org
# Restart your terminal
# Try again
```

---

### Problem 2: Port 4200 already in use

**Error Message:**
```
Port 4200 is already in use.
```

**Solution 1:** Kill the process using port 4200
```bash
# Find process using port 4200
netstat -ano | findstr :4200

# Kill the process (replace PID with actual process ID)
taskkill /PID [PID] /F
```

**Solution 2:** Use different port
```bash
ng serve --port 4300
# Then open: http://localhost:4300/
```

---

### Problem 3: Installation fails

**Error Message:**
```
npm ERR! code EINTEGRITY
```

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
# Then reinstall
npm install
```

---

### Problem 4: API Rate Limit

**Error Message:**
```
GitHub API rate limit exceeded
```

**Solution:**
- Wait for 1 hour (GitHub resets limits)
- Or use a different GitHub username
- Or add authentication token (see docs)

---

### Problem 5: Blank page in browser

**Possible Causes:**
- JavaScript errors in console
- Port not accessible
- Build failed

**Solution:**
```bash
# Check console for errors (F12 in browser)
# Restart the server
# Clear browser cache
# Try incognito mode
```

---

## 🎯 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Check Angular version
ng version

# Generate new component (if needed)
ng generate component component-name

# Serve with specific port
ng serve --port 4300

# Open in browser automatically
ng serve --open

# Build and watch for changes
npm run watch
```

---

## 📂 Where to Find Things

### Want to change the GitHub username?
```
📁 src/app/services/github.service.ts
Line 10: private username = 'shreeramk';
```

### Want to modify colors?
```
📁 src/styles.css
Global color variables
```

### Want to edit a component?
```
📁 src/app/components/[component-name]/
Each component has:
- .ts file (logic)
- .html file (template)
- .css file (styles)
```

### Want to see API calls?
```
📁 src/app/services/github.service.ts
All API methods are here
```

---

## 🌐 Browser Compatibility

### Recommended Browsers:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)

### Not Supported:
- ❌ Internet Explorer

---

## 📊 Expected File Sizes After Installation

```
node_modules/     ~300-400 MB    (npm packages)
dist/             ~5-10 MB       (after build)
Source files      ~500 KB        (your code)
```

---

## ⚡ Performance Tips

### First Load:
- Initial build: 10-20 seconds
- Hot reload: 2-3 seconds
- API call: 1-2 seconds

### To Improve Performance:
1. Close other applications
2. Use production build for testing
3. Clear browser cache
4. Update Node.js to latest LTS

---

## 🎓 Learning Path

### If you're new to Angular:

1. **Start Here:**
   - Look at `app.component.ts` (main component)
   - Check `github.service.ts` (API calls)
   - Open `profile-sidebar.component.ts` (simple component)

2. **Understand the Flow:**
   ```
   app.component.ts
     ↓ (calls service)
   github.service.ts
     ↓ (makes HTTP request)
   GitHub API
     ↓ (returns data)
   profile-sidebar.component.ts
     ↓ (displays data)
   Browser
   ```

3. **Make a Small Change:**
   - Edit `profile-sidebar.component.css`
   - Change a color
   - Save and see live reload!

---

## 🔥 Pro Tips

### 1. Use Browser DevTools
```
Press F12 to open
- Console: See errors
- Network: See API calls
- Elements: Inspect HTML/CSS
- Device Mode: Test responsive design
```

### 2. Hot Reload is Active
```
Save any file → Browser automatically refreshes
No need to restart server!
```

### 3. VS Code Extensions (Optional)
```
- Angular Language Service
- Angular Snippets
- Prettier (code formatter)
- ESLint (code linting)
```

### 4. Chrome Extensions (Optional)
```
- Angular DevTools
- JSON Formatter
- GitHub Dark Theme
```

---

## 📞 Need Help?

### Check Documentation:
1. `README.md` - Overview
2. `SETUP_INSTRUCTIONS.md` - Detailed setup
3. `ASSIGNMENT_COMPLETION.md` - Features explained
4. `PROJECT_SUMMARY.md` - Architecture overview
5. `FILE_STRUCTURE.md` - File organization

### Common Questions:

**Q: How long does installation take?**
A: 2-3 minutes for npm install, then 10-20 seconds to start server

**Q: Do I need internet connection?**
A: Yes, for initial npm install and GitHub API calls

**Q: Can I use a different GitHub username?**
A: Yes! Edit `src/app/services/github.service.ts`

**Q: How do I stop the server?**
A: Press `Ctrl + C` in the terminal

**Q: Can I build for production?**
A: Yes! Run `npm run build`

---

## ✅ Success Checklist

Before reporting any issues, make sure:

- [ ] Node.js v16+ is installed
- [ ] npm install completed successfully
- [ ] No error messages in terminal
- [ ] Port 4200 is available
- [ ] Browser opened http://localhost:4200/
- [ ] Internet connection is active
- [ ] Firewall allows Node.js

---

## 🎉 Ready to Start!

### Your Next Steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open browser:**
   ```
   http://localhost:4200/
   ```

4. **Enjoy the app!** 🚀

---

## 📚 Additional Resources

- **Angular Docs:** https://angular.io/docs
- **GitHub API:** https://docs.github.com/en/rest
- **ECharts:** https://echarts.apache.org/
- **TypeScript:** https://www.typescriptlang.org/

---

**Everything is ready! Just run `npm install` and `npm start`!** ✨

**Or double-click `start.bat` for instant setup!** ⚡
