# User Profiling App for Urban Design

A comprehensive web application that captures user preferences, behavioral traits, and built-environment choices to inform urban planning and Be.FM behavioral modeling.

## 🎯 Overview

This app collects rich user data through 5 engaging modules:

1. **Quick Profile** (2 min) - Demographics + dispositional sliders
2. **Behavior Mini-Games** (3 min) - Risk, time, social preferences via decision games
3. **Personality Assessment** (2 min) - Big Five traits via image pairs
4. **Choose Your City** (3 min) - Built environment preferences via visual comparisons
5. **Reflection & Consent** (1 min) - Feedback and data usage consent

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

## 📊 Data Output

The app outputs a comprehensive behavioral and preference profile with **67 attributes** including:

### A. Demographics (11 fields)
- Age band, gender, location, education, employment, housing type

### B. Personality (10 fields)
- Big Five traits (O, C, E, A, N)
- Self-reported risk attitude, time preference, social orientation, environmental concern, ambiguity tolerance

### C. Behavioral Primitives (12 fields)
- Risk aversion, loss aversion, ambiguity aversion
- Discount rates (short/long horizon), present bias
- Altruism, inequity aversion, cooperation, trust
- Norm sensitivity, framing sensitivity

### D. Built-Environment Preferences (30 fields)
- Nature & biophilia
- Visual complexity, variety
- Openness (indoor/outdoor)
- Light & views
- Density, buzz, traffic tolerance
- Style preferences (historic/contemporary)
- Materials, iconic buildings
- Legibility vs exploratory complexity
- Layout preferences (home/workplace)

### E. Session Metadata (4 fields)
- Device type, language, completion time, quality checks

## 💾 Database

Data is stored in SQLite (`user_profiles.db`) with three tables:

1. **user_profiles** - Main profile with all calculated attributes
2. **behavioral_responses** - Raw behavioral task responses
3. **image_choices** - Raw image pair choices

### Export Data

Access `/api/export` to download data:

```bash
# JSON format
curl http://localhost:3000/api/export

# CSV format
curl http://localhost:3000/api/export?format=csv > profiles.csv
```

## 🖼️ Replacing Placeholder Images

Currently, the app uses emoji placeholders. To use real images:

### Option 1: Local Images

1. Create `/public/images/` directory
2. Add images with descriptive names (e.g., `street_green_trees.jpg`)
3. Update image components:

```tsx
// In Module4.tsx, replace placeholders:
optionA: {
  description: 'Street with trees',
  imageUrl: '/images/street_green_trees.jpg', // Add this
  placeholder: '🌳🏘️🌳', // Remove after adding real images
}
```

4. Update the rendering code to use `<Image>` component:

```tsx
<Image
  src={currentPair.optionA.imageUrl}
  alt={currentPair.optionA.description}
  width={600}
  height={400}
  className="object-cover"
/>
```

### Option 2: External URLs

1. Host images on a CDN or image service
2. Add domains to `next.config.js`:

```js
module.exports = {
  images: {
    domains: ['your-cdn.com', 'images.unsplash.com'],
  },
}
```

3. Use full URLs in image pairs

### Recommended Image Specifications

- **Format**: JPG or WebP
- **Dimensions**: 1200x800px (4:3 aspect ratio)
- **Size**: < 300KB each (optimized)
- **Consistency**: Same time of day, weather, camera angle for fair comparisons
- **Quantity needed**:
  - Module 3 (Personality): 18 image pairs (36 images)
  - Module 4 (Built environment): 28 image pairs (56 images)
  - **Total**: ~92 images

### Creating Custom Image Sets

Update the `imagePairs` arrays in:
- `/components/Module3.tsx` - Personality assessment
- `/components/Module4.tsx` - Built environment preferences

Each pair should have:
```tsx
{
  dimension: 'biophilia', // Must match calculation logic
  pairId: 'bio_1',
  context: 'As your everyday home street',
  question: 'Where would you rather live?',
  optionA: {
    description: 'Street with trees',
    imageUrl: '/images/street_trees.jpg',
  },
  optionB: {
    description: 'Street without trees',
    imageUrl: '/images/street_no_trees.jpg',
  },
}
```

## 🧮 Behavioral Calculations

The app automatically calculates behavioral parameters from raw responses:

- **Risk aversion**: Fitted from lottery choices using CRRA approach
- **Time discounting**: Short and long-horizon discount rates
- **Social preferences**: Altruism, inequity aversion, cooperation indices
- **Norm sensitivity**: Response to social cues
- **Big Five**: Derived from validated image pairs (requires calibration)

See `/lib/calculations.ts` for implementation details.

## 🎨 Customization

### Styling

- Uses Tailwind CSS
- Color scheme defined in `tailwind.config.js`:
  - Primary: Indigo (#4F46E5)
  - Secondary: Cyan (#06B6D4)
  - Accent: Amber (#F59E0B)

### Adding Questions

1. Add to relevant module component
2. Ensure calculation logic in `/lib/calculations.ts` handles new data
3. Update database schema in `/lib/db.ts` if adding new fields

### Languages

To add translations:
1. Create translation files (e.g., `/locales/ar.json`)
2. Use i18n library (next-intl recommended)
3. Update session_language field in database

## 📱 Mobile Optimization

The app is mobile-first with:
- Touch-friendly large tap targets
- Responsive layouts (grid → stack on mobile)
- Optimized images for mobile bandwidth
- Progress saving to localStorage (resume if interrupted)

## 🔒 Privacy & Consent

- All data is anonymous (UUID-based)
- Explicit consent module (Module 5)
- Users can download their own data
- Session ID allows withdrawal requests

## 🐛 Troubleshooting

### Database locked error
```bash
# Stop any running instances
pkill -f "node.*next"
# Delete lock file if exists
rm user_profiles.db-wal
```

### Images not loading
- Check `next.config.js` has correct domains
- Verify file paths in `/public/images/`
- Check browser console for errors

### Build errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

## 📈 Analytics Integration

To add analytics:

1. Install library:
```bash
npm install @vercel/analytics
```

2. Add to `/app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Deploy (automatic)

**Note**: SQLite doesn't work on Vercel. For production, migrate to PostgreSQL:

```bash
# Install PostgreSQL adapter
npm install pg

# Update /lib/db.ts to use PostgreSQL
# Set DATABASE_URL environment variable
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (local) / PostgreSQL (production)
- **State**: React hooks (no external state library needed)

## 🤝 Contributing

This app is designed to be extended. Common additions:

- **More behavioral games**: Add to Module 2
- **Different personality assessment**: Replace Module 3 with validated test
- **Video choices**: Replace static images with videos
- **Real-time validation**: Add attention checks throughout
- **Multi-language**: Add i18n support

## 📄 License

MIT License - free to use and modify for research and commercial purposes.

## 🙏 Acknowledgments

Methodology based on:
- Behavioral economics (Kahneman, Tversky)
- Big Five personality assessment (Costa & McCrae)
- Urban perception research (SPECS, Place Pulse)
- Be.FM behavioral modeling framework

## 📧 Support

For questions or issues, please open a GitHub issue or contact the development team.

---

**Built with ❤️ for better cities**
