# Prime Visuals Portfolio - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium portfolio sites like Behance, Awwwards-featured portfolios, and high-end creative agencies. Focus on making the work the hero with a sophisticated, gallery-like presentation.

## Core Design Philosophy
Premium, minimalist aesthetic that lets graphic design work take center stage. Every element should communicate luxury and professional expertise.

## Typography System
**Primary Font**: Poppins for headings and emphasis
**Secondary Font**: Inter for body text and UI elements
**Hierarchy**:
- Hero headline: 3.5rem (56px) bold
- Section headings: 2.5rem (40px) semibold
- Subheadings: 1.5rem (24px) medium
- Body text: 1rem (16px) regular
- Small text/captions: 0.875rem (14px)

## Layout & Spacing
**Tailwind spacing units**: Use 4, 8, 12, 16, 20, 24, 32 for consistent rhythm
**Section padding**: py-20 desktop, py-12 mobile
**Container**: max-w-7xl with px-6 on mobile, px-12 on desktop
**Grid systems**: 3-column for portfolio items on desktop, 2-column on tablet, single column on mobile

## Component Architecture

### Professional Loader (0.5s)
Animated logo reveal with smooth fade: Prime Visuals wordmark scales from 0.8 to 1.0 with opacity 0 to 1, gold accent line draws in beneath. Background matches site aesthetic (not transparent). Full viewport overlay that dismisses smoothly.

### Navigation
Fixed header with logo left, menu items right. Transparent background with backdrop blur when scrolled. Mobile: hamburger menu with full-screen overlay. Include: Home, Portfolio, Services, About, Contact.

### Hero Section
Full-height viewport (min-h-screen) with bold statement.
**Layout**: Left-aligned text content (60% width) with tagline "Design That Looks Expensive" as primary headline. Right side (40%) features a curated gallery grid showcasing 3-5 best design pieces in an asymmetric layout.
**CTA**: Large prominent button "Hire Me" with gold accent, blurred background overlay
**Background**: Subtle gradient or minimal geometric pattern, not competing with portfolio pieces

### Portfolio Gallery
Masonry/grid layout with category filters (Logos, Branding, Social Media, Posters/Flyers).
**Card design**: High-quality image with subtle drop shadow, smooth hover scale (1.05) and overlay revealing project title
**Lightbox**: Click opens full-screen view with image, project description, and navigation arrows
Each project card includes brief description overlay on hover

### Services/Packages Section
Three-column layout for pricing tiers: Starter, Business, Premium
**Card structure**: 
- Package name as heading
- Price prominently displayed
- Bullet list of included services
- Feature descriptions benefit-focused
- CTA button at bottom
Center column (Business) elevated slightly with shadow/border accent to draw attention

### About Me Section
Two-column layout: Left side professional photo/illustration placeholder (square or circular frame with gold border accent), right side text content describing expertise, style, and approach. Photography style should be professional studio quality.

### Contact Section
Two-column layout: Left side contact form (Name, Email, Message fields with clean minimal styling), right side contact methods (WhatsApp button with icon, Email button, optional social links). Large headline "Let's Work Together!" Form inputs with subtle borders, focus states with gold accent.

## Images

### Hero Section
**Large hero treatment**: Right side asymmetric gallery grid (3-5 design pieces). These should be portfolio highlights - logos, branding materials, social media designs arranged in staggered grid pattern.

### Portfolio Section
High-quality images of design work across categories. Each image optimized and lazy-loaded. Minimum 9-12 portfolio pieces total showcasing variety.

### About Section
Professional headshot or illustrated portrait of designer. Square format, 400x400px minimum, with subtle gold border or frame effect.

### Service Icons
Simple line icons for each service category (vector/SVG from Heroicons or similar library)

## Color Palette
**Primary**: Pure black (#000000) for text and key elements
**Secondary**: Pure white (#FFFFFF) for backgrounds and contrast
**Accent**: Rich gold (#D4AF37) for CTAs, highlights, and premium touches
**Neutrals**: Gray scale (#F5F5F5, #E5E5E5, #333333) for subtle elements

## Interactive Elements
**Hover states**: Smooth 300ms transitions on all interactive elements
**Portfolio cards**: Scale transform on hover with overlay fade-in
**Buttons**: Gold background with black text, subtle shadow lift on hover
**Links**: Underline animation from center outward
**Scroll animations**: Subtle fade-up on section entry (use sparingly for polish, not distraction)

## Mobile Responsiveness
**Breakpoints**: sm: 640px, md: 768px, lg: 1024px, xl: 1280px
**Adjustments**: 
- Hero: Stack content vertically, gallery below text
- Portfolio: 2 columns tablet, 1 column mobile
- Services: Stack cards vertically on mobile
- Contact: Single column layout
- Typography scales down 20-30% on mobile

## SEO Optimization Structure
Every page includes optimized meta titles (60 chars), descriptions (155 chars), OpenGraph tags, and Twitter cards. H1 once per page, H2 for sections. All images have descriptive alt text. Schema markup for ProfilePage and LocalBusiness included.