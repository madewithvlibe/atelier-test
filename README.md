# ATELIER - Architecture Firm Website

An ultra-modern, minimalist architecture firm website built with Next.js 15, featuring a unique "hold to view" interaction and geometric line overlays.

## Features

### Design
- **Ultra Minimal Black & White Aesthetic** - Pure black background with white text and elements
- **Geometric Line Overlays** - Super thin lines randomly positioned over images, resembling architectural maps
- **Hold to View Interaction** - Images are darkened by default; hold mouse/touch to reveal the full image
- **One-Page Layout** - All content on a single scrollable page with clear sections
- **Fully Responsive** - Optimized for all screen sizes

### Sections
1. **Hero** - Large typography with geometric line accents
2. **Philosophy** - About section with stats
3. **Selected Works** - Grid of 11 projects with hold-to-view feature
4. **Contact Form** - Minimal form with database integration
5. **Footer** - Contact information and details

### Technical Stack
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v3** for styling
- **Vlibe Base SDK** for database (contacts storage)
- **Vlibe Edit Mode** for visual editing in Builder

### Database Integration
The contact form submissions are stored in the Vlibe Database using the `contacts` table with the following fields:
- name
- email
- message
- status
- createdAt

## Project Images
The website showcases 11 architectural projects:
- 5 Residential projects (beach villas and modern homes)
- 6 Commercial projects (skyscrapers and corporate towers)

All images are converted to grayscale for the minimal aesthetic and feature:
- Random geometric line overlays
- Hold-to-view reveal effect
- Project information overlay

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Hold to View Feature

The signature interaction of this site:
1. Project images appear darkened with a 70% black overlay
2. Geometric lines (0.5px thin) are overlaid in random positions
3. On hover, "HOLD TO VIEW" hint appears
4. Press and hold (mouse or touch) to fade out the overlay
5. Release to return to darkened state

This creates an engaging, interactive way to view the portfolio while maintaining the minimal aesthetic.
