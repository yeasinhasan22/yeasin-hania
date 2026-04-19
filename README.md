# Shihab & Emma - Wedding Invitation 💒

A beautiful, elegant wedding invitation website created for Shihab & Emma's special day. This modern, romantic invitation features smooth animations, a countdown timer, photo gallery, and background music player.

## 🎨 Features

- **Elegant Cover Design** - Floral romantic design with smooth opening animation
- **Countdown Timer** - Live countdown to the wedding day
- **Order of Events** - Beautiful timeline showing the wedding schedule
- **Location Details** - Venue information with Google Maps integration
- **Dress Code** - Attire guidelines for guests
- **Gift Registry** - Information about gifts and contributions
- **Photo Gallery** - Lightbox gallery showcasing couple photos
- **Music Player** - Floating music player with playlist support
- **RSVP Section** - Contact information for guest responses
- **Fully Responsive** - Beautiful on all devices (mobile, tablet, desktop)
- **Smooth Animations** - Framer Motion powered transitions
- **Sage Green & Ivory Theme** - Elegant color palette

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Icons** - Beautiful icon library

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd wedding-invitation
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Wedding Date

Edit `components/Countdown.tsx`:
```typescript
const weddingDate = new Date('YOUR_DATE_HERE');
```

### Update Venue Information

Edit `components/Location.tsx` to update:
- Venue name
- Address
- Time
- Google Maps link

### Add Your Photos

1. Replace placeholder images in `components/PhotoGallery.tsx`
2. Add actual wedding photos to `public/images/`

### Add Music

1. Place your wedding music files in `public/music/`
2. Update tracks in `components/MusicPlayer.tsx`

### Customize Colors

Edit `app/globals.css` to modify the color scheme:
```css
:root {
  --sage: #8B9A7D;      /* Primary green */
  --dusty-rose: #D4A5A5; /* Accent color */
  --ivory: #FFFEF8;      /* Background */
  --forest: #2C4C3B;     /* Text color */
}
```

## 📁 Project Structure

```
wedding-invitation/
├── app/
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx        # Main page with all sections
│   └── globals.css     # Global styles and theme
├── components/
│   ├── Cover.tsx              # Animated cover
│   ├── Countdown.tsx          # Wedding countdown
│   ├── Timeline.tsx           # Order of events
│   ├── Location.tsx           # Venue details
│   ├── DressCode.tsx          # Dress code info
│   ├── Gifts.tsx              # Gift registry
│   ├── RSVP.tsx               # RSVP section
│   ├── PhotoGallery.tsx       # Photo gallery
│   └── MusicPlayer.tsx        # Music player
├── public/
│   ├── music/         # Wedding music files
│   └── images/        # Wedding images
└── package.json
```

## 🎵 Music Files

Add your wedding music to the `public/music/` directory:
- wedding-song-1.mp3
- wedding-song-2.mp3
- wedding-song-3.mp3

Supported formats: MP3, WAV, OGG

## 🖼️ Images

Replace placeholder images in `components/PhotoGallery.tsx` with your actual wedding photos. Recommended size: 800x600px or higher.

## 📱 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

Build for production:
```bash
npm run build
npm start
```

## 🎨 Design Features

- **Sage Green & Ivory Theme** - Elegant, romantic color palette
- **Playfair Display Font** - Beautiful serif headings
- **Inter Font** - Clean, readable body text
- **Smooth Animations** - Fade-ins, slide-ups, and hover effects
- **Floral Decorations** - Delicate botanical illustrations
- **Responsive Design** - Perfect on all screen sizes

## 📄 License

This project is created for Shihab & Emma's wedding. Feel free to use it for your own wedding invitation!

## 💝 Message from the Couple

Thank you for being part of our special day. We look forward to celebrating with you!

---

Created with love for Shihab & Emma's wedding 💕