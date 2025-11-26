# Design Guidelines: IT Services Startup Landing Page

## Design Approach
**Modern Enterprise UI System** - Drawing from enterprise design leaders like Linear, Stripe, and Vercel, with premium glass-morphism and gradient treatments to convey innovation and technical excellence.

## Core Design Principles
- **Trust-First Design**: Clean, spacious layouts with clear hierarchy to establish credibility
- **Tech-Forward Aesthetic**: Subtle gradients, glass effects, and modern card treatments
- **Conversion-Optimized**: Strategic CTA placement, visual flow directing users toward contact
- **Enterprise-Ready**: Professional polish without sacrificing approachability

## Typography System
- **Headings**: Inter or Plus Jakarta Sans (700-800 weight)
  - H1 Hero: text-5xl md:text-6xl lg:text-7xl
  - H2 Section: text-3xl md:text-4xl lg:text-5xl
  - H3 Cards: text-xl md:text-2xl
- **Body**: Same family (400-500 weight)
  - Primary: text-base md:text-lg
  - Secondary: text-sm md:text-base
- **Accent Font**: Optional monospace for technical details (e.g., "20+ Projects", stats)

## Layout & Spacing
**Tailwind Units**: Consistently use 4, 6, 8, 12, 16, 20, 24, 32 for predictable rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Container: max-w-7xl mx-auto px-6 md:px-8
- Card spacing: gap-6 md:gap-8
- Component margins: mb-8, mb-12, mb-16 for vertical flow

## Component Specifications

### Hero Section
- **Layout**: Full-width with centered content, max-w-4xl for text
- **Background**: Subtle gradient mesh or animated gradient (brand colors with 20% opacity overlay)
- **Image**: Large hero image showing team collaboration, modern office, or tech visualization (right side on desktop, background on mobile)
- **Elements**: 
  - Enhanced logo (top left, crisp SVG)
  - Headline + subheadline + 2 CTAs (primary + secondary)
  - Trust indicators below CTAs: "Trusted by 50+ Companies" | "24/7 Support" | "99.9% Uptime"
- **Glass Button Treatment**: Buttons on images use backdrop-blur-sm bg-white/10 border border-white/20

### Services Grid (6 Cards)
- **Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Card Style**: Glass-morphism cards with subtle borders, hover lift effect
  - bg-white/5 backdrop-blur-md border border-white/10
  - Padding: p-8
  - Icon container: w-14 h-14 rounded-xl bg-gradient-to-br (brand colors)
  - Each card: Icon + Title + 2-3 line description + "Learn More" link
- **Services**: Web Development, Mobile Apps, E-commerce, Cloud Solutions, AI & Data Analytics, PLM Services

### Why Choose Us
- **Layout**: 2-column split (image left, content right on desktop)
- **Elements**: 
  - 4-5 value propositions with checkmark icons
  - Stats row: 3-column grid showing metrics (Projects, Clients, Success Rate)
  - Supporting image: Team photo or technology visualization

### Process/Workflow
- **Layout**: Horizontal timeline or 4-step process cards
- **Style**: Numbered circles connected by lines, each step in its own card
- **Steps**: Consultation → Planning → Development → Launch & Support

### Testimonials
- **Layout**: 3-column grid of testimonial cards
- **Card Contents**: Client photo, quote, name, company, rating stars
- **Style**: Elevated cards with subtle shadows

### Portfolio/Case Studies
- **Layout**: 2-column grid of project cards with large preview images
- **Card**: Image + project title + tech stack tags + brief results
- **CTA**: "View All Projects" button below grid

### Contact Section
- **Layout**: 2-column (form left, info right on desktop)
- **Form Fields**: Name, Email, Service Interest (dropdown), Message
- **Info Side**: Office hours, response time, alternative contact methods, location if applicable
- **Background**: Subtle gradient or solid with texture

### AI Support Widget
- **Position**: Fixed bottom-right corner
- **Trigger**: Floating circular button with chat icon and pulse animation
- **Chat Window**: Glass-morphism panel, 400px wide, max-h-96
- **Messages**: User bubbles (brand color), bot bubbles (neutral), typing indicator

### Footer
- **Layout**: 4-column grid (Company, Services, Resources, Contact)
- **Elements**: 
  - Logo + tagline
  - Service links (all 6 services)
  - Newsletter signup inline form
  - Social media icons
  - Copyright + privacy links
- **Style**: Dark background (bg-gray-900) with lighter text

## Images Strategy
- **Hero Image**: YES - Large, high-quality image showing modern tech workspace or team collaboration
- **Service Icons**: Use Heroicons or custom illustrated icons in brand colors
- **Process Illustrations**: Simple line-art or isometric illustrations
- **Testimonial Photos**: Circular cropped client headshots
- **Portfolio**: Real project screenshots or mockups (3-4 featured cases)
- **Why Choose Us**: Professional team photo or technology infrastructure visualization

## Visual Treatments
- **Gradients**: Subtle 45deg gradients using brand colors at 15-30% opacity for backgrounds
- **Glass Effects**: backdrop-blur-md with bg-white/5 to bg-white/10 for cards
- **Borders**: border-white/10 for glass cards, solid borders for standard cards
- **Shadows**: Minimal - only on elevated elements (shadow-lg on hover)
- **Animations**: MINIMAL - only subtle hover lifts (translate-y-1), no scroll animations

## Mobile-First Specifications
- All grids collapse to single column on mobile
- Hero text: Reduce by 2 size steps on mobile
- Touch targets: Minimum 44px height for buttons
- Hamburger menu for navigation (slide-in drawer)
- Contact form: Full-width on mobile with stacked layout
- Section padding: Reduce to py-12 on mobile

## Accessibility & Performance
- Semantic HTML5 structure
- ARIA labels on interactive elements
- Color contrast ratio: Minimum 4.5:1 for text
- Lazy-load images below fold
- Inline critical CSS
- Optimize logo: Export as crisp SVG at multiple resolutions

This design creates a modern, trustworthy, conversion-focused landing page that positions the startup as a professional IT services provider while maintaining visual interest through strategic use of glassmorphism and gradients.