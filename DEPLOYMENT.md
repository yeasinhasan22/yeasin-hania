# 🚀 Deployment Guide - Shihab & Emma Wedding Invitation

## Quick Deployment Options

### 1. Vercel (Recommended) ⭐
The easiest and fastest way to deploy your Next.js application.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to [Vercel](https://vercel.com) for automatic deployments.

### 2. Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

### 3. GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Update package.json scripts
"scripts": {
  "export": "next build",
  "deploy": "gh-pages -d out"
}

# Deploy
npm run deploy
```

## Environment Setup

### Required Dependencies
All dependencies are already installed in `package.json`:
```json
{
  "next": "^16.2.4",
  "react": "^19.1.0",
  "framer-motion": "^11.15.0",
  "react-icons": "^5.5.0"
}
```

## Customization Checklist

Before deploying, update the following:

### 1. Wedding Date
**File:** `components/Countdown.tsx`
```typescript
const weddingDate = new Date('2027-09-18T00:00:00'); // Change this
```

### 2. Couple Information
**File:** `components/TheCouple.tsx`
- Update names (Shihab & Emma)
- Add real photos
- Update descriptions and fun facts

### 3. Venue Details
**File:** `components/Location.tsx`
- Venue name: "Villa Montalcino"
- Address and Google Maps link
- Time: "17:00 to 02:00"

### 4. RSVP Contact
**File:** `components/RSVP.tsx`
- Email: rsvp@shihabemma.wedding
- Phone: +1 (234) 567-890
- RSVP deadline

### 5. Photo Gallery
**File:** `components/PhotoGallery.tsx`
- Replace Unsplash images with real wedding photos
- Add captions for each photo

### 6. Music Files
**Files:** `public/music/`
- Add wedding music files (MP3 format)
- Update track names in `components/MusicPlayer.tsx`

### 7. Timeline Events
**File:** `components/Timeline.tsx`
- Update event times
- Modify event descriptions
- Add or remove events as needed

## Performance Optimization

### Image Optimization
Use Next.js Image component for better performance:
```typescript
import Image from 'next/image';

<Image
  src="/images/wedding-photo.jpg"
  alt="Wedding photo"
  width={800}
  height={600}
  priority
/>
```

### Build Optimization
The project is already optimized with:
- Tree shaking
- Code splitting
- Lazy loading
- Image optimization
- Font optimization

## Domain Configuration

### Custom Domain Setup
1. Go to your hosting provider (Vercel/Netlify)
2. Add your custom domain
3. Update DNS records:
   - A record: `@` → hosting provider IP
   - CNAME: `www` → hosting provider

### SSL Certificate
Automatically provided by Vercel/Netlify for free.

## Analytics & Monitoring

### Google Analytics
Add to `app/layout.tsx`:
```typescript
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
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

## Pre-Deployment Checklist

- [ ] Update wedding date
- [ ] Replace placeholder photos with real images
- [ ] Update venue information
- [ ] Verify RSVP contact details
- [ ] Add wedding music files
- [ ] Test all animations and interactions
- [ ] Check mobile responsiveness
- [ ] Verify all links work correctly
- [ ] Test music player functionality
- [ ] Check photo gallery lightbox
- [ ] Verify countdown timer accuracy
- [ ] Test navigation menu
- [ ] Check scroll-to-top button

## Performance Testing

### Lighthouse Score
Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 95+

### Test Locally
```bash
# Build for production
npm run build

# Test production build
npm start
```

## Troubleshooting

### Common Issues

1. **Build Errors**
   - Clear cache: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

2. **Font Issues**
   - Fonts are loaded from Google Fonts CDN
   - Ensure internet connection during build

3. **Image Loading**
   - Use optimized images (WebP format recommended)
   - Keep images under 500KB each

4. **Animation Performance**
   - Reduced motion preferences are respected
   - Animations use GPU acceleration

## Post-Deployment

### Monitor Performance
- Use Vercel Analytics or Google Analytics
- Check Core Web Vitals
- Monitor bounce rate and user engagement

### Update Content
- Update RSVP status as responses come in
- Add photos from the actual wedding
- Update timeline if needed
- Post wedding: Add thank you message

## Security Considerations

- No sensitive data in client-side code
- RSVP form requires backend integration
- Email addresses are visible (consider contact forms)
- HTTPS is enforced automatically

## Backup & Recovery

### Regular Backups
- Use GitHub for version control
- Export RSVP responses regularly
- Backup custom images and music

### Rollback Procedure
```bash
# Vercel
vercel rollback

# Or deploy previous commit
git checkout <previous-commit>
vercel --prod
```

## Cost Estimate

### Hosting Costs
- Vercel: Free for personal use
- Netlify: Free tier available
- Custom Domain: $10-15/year

### Total Cost: $10-15/year (domain only)

## Support & Maintenance

### Regular Updates
- Keep dependencies updated
- Monitor for security updates
- Update content as needed

### Long-term Maintenance
- Consider archiving after wedding
- Keep photos and memories accessible
- Transition to "Thank You" page post-wedding

---

**Congratulations on your upcoming wedding! 💒**

This invitation is ready to make your special day even more memorable!