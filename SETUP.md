# Setup Guide

## Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to http://localhost:3000

You should see the welcome screen!

## What's Included

✅ **All 5 modules** - Complete user profiling flow
✅ **67 attributes** - Comprehensive data collection
✅ **SQLite database** - Automatic data persistence
✅ **Mobile-responsive** - Works great on phones
✅ **Export API** - Download data as JSON or CSV
✅ **Behavioral calculations** - Automatic parameter derivation

## Testing the Full Flow

1. Click "Let's Begin!"
2. Complete all 5 modules (~10 minutes)
3. Your profile will be saved to `user_profiles.db`
4. Download your data on the completion screen

## Viewing Collected Data

### Via API (JSON)
```bash
curl http://localhost:3000/api/export | json_pp
```

### Via API (CSV)
```bash
curl http://localhost:3000/api/export?format=csv > profiles.csv
```

### Via Database Browser
```bash
# Install SQLite browser
sudo apt-get install sqlitebrowser

# Open database
sqlitebrowser user_profiles.db
```

## Adding Real Images

See `README.md` section "Replacing Placeholder Images" for detailed instructions.

Quick steps:
1. Create `/public/images/` directory
2. Add your street/building photos
3. Update `Module3.tsx` and `Module4.tsx` with image URLs
4. Test on localhost

## Customization

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#4F46E5',    // Your brand color
  secondary: '#06B6D4',   // Accent color
  accent: '#F59E0B',      // Highlight color
}
```

### Add Questions
Edit module components in `/components/Module*.tsx`

### Change Database
For production, switch to PostgreSQL:
1. Install `pg` package
2. Update `/lib/db.ts`
3. Set `DATABASE_URL` environment variable

## Deployment

### Local Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Note**: For production deployment, migrate to PostgreSQL (SQLite doesn't work on serverless).

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Database locked
```bash
# Stop all instances
pkill -f "node.*next"

# Remove lock files
rm user_profiles.db-wal user_profiles.db-shm
```

### Build errors
```bash
# Clear and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## Next Steps

1. ✅ Test the complete flow
2. 📸 Add real images to Module 3 and 4
3. 🎨 Customize colors and branding
4. 🌍 Add translations (optional)
5. 📊 Connect to analytics (optional)
6. 🚀 Deploy to production

## Need Help?

- Check `README.md` for detailed documentation
- Open an issue on GitHub
- Review Next.js docs: https://nextjs.org/docs

---

**You're all set! Happy data collecting! 🎉**
