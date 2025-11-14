# Image Replacement Guide

This guide explains how to replace emoji placeholders with real streetscape and building images.

## Overview

The app currently uses emoji placeholders in:
- **Module 3**: 18 image pairs for personality assessment (36 images)
- **Module 4**: 28 image pairs for built environment preferences (56 images)

**Total needed**: ~92 high-quality images

## Image Specifications

### Technical Requirements
- **Format**: JPG or WebP (optimized)
- **Dimensions**: 1200x800px (4:3 aspect ratio)
- **File size**: < 300KB each
- **Naming**: Descriptive, e.g., `street_green_trees_amsterdam.jpg`

### Photography Guidelines

For fair comparisons, keep these consistent across pairs:

✅ **Same time of day** (preferably golden hour or overcast for even lighting)
✅ **Same weather conditions** (clear or consistent overcast)
✅ **Same camera angle** (eye level, centered)
✅ **Same season** (spring/summer for greenery comparison)
✅ **No people** (or consistent crowd levels)

### What to Photograph

#### Module 3 - Personality (18 pairs)

Each pair tests one Big Five dimension:

**Openness** (3 pairs):
- Traditional vs modern art/architecture
- Familiar vs novel environments
- Organized vs creative spaces

**Conscientiousness** (3 pairs):
- Spontaneous vs planned spaces
- Flexible vs structured environments
- Quick vs thorough approaches

**Extraversion** (3 pairs):
- Quiet vs busy social spaces
- Solitary vs group environments
- Private vs open collaborative spaces

**Agreeableness** (3 pairs):
- Competitive vs collaborative spaces
- Direct vs diplomatic environments
- Individual vs team-oriented spaces

**Neuroticism** (3 pairs):
- Calm vs stimulating environments
- Steady vs dynamic spaces
- Simple vs complex environments

#### Module 4 - Built Environment (28 pairs)

**Biophilia** (2 pairs):
- Tree-lined residential street vs same street without trees
- Park pathway vs paved urban pathway

**Complexity** (2 pairs):
- Minimalist modern building vs ornate classical building
- Simple geometric facade vs detailed architectural facade

**Variety** (1 pair):
- Uniform building style street vs eclectic mixed-style street

**Openness** (2 pairs outdoors, 2 indoors):
- Narrow street canyon vs wide boulevard
- Enclosed alley vs open plaza
- Cellular apartment layout vs open-plan loft
- Small-room house vs open-plan house

**Daylight & Views** (2 pairs):
- Room with small windows vs floor-to-ceiling glass
- Close courtyard view vs distant panoramic view

**Density & Buzz** (3 pairs):
- Low-density suburban vs high-density urban
- Quiet residential street vs lively commercial street
- Sleepy side street vs busy main street

**Traffic** (1 pair):
- Pedestrianized street vs traffic-heavy road

**Style & Materials** (4 pairs):
- Historic/classical building vs contemporary/modern building
- Heritage district vs new development
- Timeless classic design vs cutting-edge contemporary
- Natural materials (brick/wood) vs modern materials (glass/steel)

**Iconic Buildings** (1 pair):
- Contextual harmonious building vs bold landmark building

**Legibility** (2 pairs):
- Grid street layout vs organic winding streets
- Clear straightforward paths vs maze-like exploration

**Interior Preferences** (3 pairs):
- Traditional separate rooms vs open-plan living (home)
- Closed rooms vs open space (home privacy)
- Private offices vs open-plan workspace

## Step-by-Step Replacement

### Option 1: Use Your Own Photos

1. **Create image directory**:
```bash
mkdir -p public/images
```

2. **Add your images** with clear naming:
```
public/images/
├── personality/
│   ├── openness_1_traditional.jpg
│   ├── openness_1_modern.jpg
│   ├── openness_2_familiar.jpg
│   └── ...
└── environment/
    ├── biophilia_1_trees.jpg
    ├── biophilia_1_no_trees.jpg
    ├── complexity_1_minimal.jpg
    └── ...
```

3. **Update Module3.tsx**:
```tsx
// Before:
optionA: {
  description: 'Traditional art gallery',
  placeholder: '🖼️ Classic paintings',
},

// After:
optionA: {
  description: 'Traditional art gallery',
  imageUrl: '/images/personality/openness_1_traditional.jpg',
},
```

4. **Update rendering to use Next.js Image**:
```tsx
import Image from 'next/image';

// In the button:
<Image
  src={currentPair.optionA.imageUrl}
  alt={currentPair.optionA.description}
  width={600}
  height={400}
  className="object-cover rounded-lg"
/>
```

### Option 2: Use Stock Photos

**Recommended sources**:
- Unsplash (free, high-quality urban photography)
- Pexels (free stock photos)
- Your city's planning department (often has street photos)
- Google Street View (requires proper licensing)

**Example Unsplash search queries**:
- "tree lined street residential"
- "modern minimalist architecture"
- "busy city street people"
- "quiet residential neighborhood"
- "open plan loft interior"

### Option 3: Commission Photography

If you need consistent, high-quality images:

1. Hire local photographer
2. Provide this guide + specific locations
3. Request RAW files for post-processing
4. Budget: ~$500-1500 for full set

## Implementation Example

Here's a complete example for one image pair:

```tsx
// In Module4.tsx
const imagePairs = [
  {
    dimension: 'biophilia',
    pairId: 'bio_1',
    context: 'As your everyday home street',
    question: 'Where would you rather live?',
    optionA: {
      description: 'Street with abundant trees and greenery',
      imageUrl: '/images/environment/bio_1_trees.jpg',
      alt: 'Tree-lined residential street with green canopy and planters',
    },
    optionB: {
      description: 'Similar street with minimal greenery',
      imageUrl: '/images/environment/bio_1_no_trees.jpg',
      alt: 'Urban residential street with buildings and minimal vegetation',
    },
  },
  // ... rest of pairs
];
```

Then update the rendering:

```tsx
import Image from 'next/image';

// In the button/card component:
<div className="aspect-[4/3] relative overflow-hidden">
  <Image
    src={currentPair.optionA.imageUrl}
    alt={currentPair.optionA.alt}
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
</div>
```

## Quality Checklist

Before going live, verify:

- [ ] All 92 images are high quality (no blur, good lighting)
- [ ] Pairs are truly comparable (same time of day, weather, angle)
- [ ] File sizes are optimized (< 300KB each)
- [ ] Images load quickly on mobile
- [ ] Alt text is descriptive for accessibility
- [ ] No copyright issues (own photos or properly licensed)

## Calibration for Big Five (Advanced)

For Module 3 personality assessment to be scientifically valid:

1. **Pilot test** with 50-100 people who have completed validated Big Five questionnaires
2. **Correlate** image choices with known personality scores
3. **Adjust** image pairs or scoring weights based on correlations
4. **Validate** with new sample

Alternatively, use established image sets:
- Hilliard et al.'s image-based Big Five assessment
- International Affective Picture System (IAPS)

## Testing Images

After adding images, test:

```bash
npm run dev
```

1. Complete full survey flow
2. Check image loading speed on mobile
3. Verify choices feel natural/clear
4. Test on slow connection (DevTools > Network > Slow 3G)

## Troubleshooting

**Images not loading:**
- Check file paths are correct (`/public/images/...` becomes `/images/...` in code)
- Verify image files exist in `/public/images/`
- Check browser console for 404 errors

**Images too large:**
```bash
# Optimize with ImageMagick
convert input.jpg -resize 1200x800 -quality 85 output.jpg

# Or use online tool: squoosh.app
```

**External images:**
Add domains to `next.config.js`:
```js
module.exports = {
  images: {
    domains: ['images.unsplash.com', 'your-cdn.com'],
  },
}
```

## Quick Start with Unsplash (Example)

```tsx
// For rapid prototyping, use Unsplash Source API:
optionA: {
  description: 'Tree-lined street',
  imageUrl: 'https://source.unsplash.com/1200x800/?street,trees',
},
optionB: {
  description: 'Urban street',
  imageUrl: 'https://source.unsplash.com/1200x800/?street,urban',
},
```

**Note**: This is for prototyping only! Use specific, curated images for production.

## Budget Estimate

**DIY Photography**:
- Equipment rental: $0-200
- Time: 2-3 days
- Total: $0-500

**Stock Photos**:
- 92 images × $10-30 each
- Total: $920-2,760

**Professional Photography**:
- Day rate × 2-3 days
- Total: $1,000-3,000

**Recommended**: Start with Unsplash for prototyping, then invest in professional photography for production.

---

Need help? Open an issue with `[IMAGES]` in the title.
