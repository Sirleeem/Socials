# Design Guidelines: Link-in-Bio App

## Design Approach
**Reference-Based Design** inspired by modern link-in-bio platforms (Linktree, Beacons, Carrd) with a focus on personal branding and visual appeal. This is a profile-centric, single-page experience optimized for mobile-first viewing.

## Layout System

**Spacing Primitives:** Tailwind units of 3, 4, 6, 8, and 12
- Consistent vertical rhythm using py-8 to py-12 for sections
- Card spacing: gap-4 for link grids
- Inner padding: p-6 for cards, p-4 for compact elements

**Container Strategy:**
- Single-column centered layout: max-w-md (448px) for optimal mobile/desktop balance
- All content within container maintains consistent 24px (px-6) horizontal padding on mobile
- No multi-column layouts - keep focus on vertical scroll

**Viewport Management:**
- Natural content height - no forced 100vh constraints
- Profile section: Compact header (200-250px) with centered avatar and bio
- Links section: Grows naturally based on number of social accounts
- Minimum bottom padding: pb-16 for breathing room

## Typography Hierarchy

**Font Stack:** Google Fonts
- Primary: 'Inter' or 'DM Sans' - clean, modern sans-serif for all text
- Weight range: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

**Text Sizes:**
- Profile name: text-2xl md:text-3xl font-bold
- Bio/description: text-base font-normal leading-relaxed
- Link labels: text-base font-medium
- Footer/metadata: text-sm font-normal

## Component Library

**Profile Section:**
- Circular avatar: 120px diameter (w-30 h-30) with subtle shadow and border treatment
- Name and bio stacked vertically, center-aligned
- Optional verified badge or role tag below name
- Subtle gradient or pattern background behind profile area

**Social Link Cards:**
- Uniform card design: rounded-2xl with shadow-sm
- Height: h-14 to h-16 for comfortable tap targets (minimum 56px)
- Layout: Flex row with icon (left), label (center-left), arrow/chevron (right)
- Icon size: 24px (w-6 h-6) using Font Awesome or Heroicons
- Full-width cards stacked vertically with gap-4
- Hover state: Subtle lift effect (transform translateY)

**Icon Strategy:**
Use Font Awesome via CDN for comprehensive social media icon coverage:
- Instagram, Twitter/X, LinkedIn, GitHub, TikTok, YouTube, Facebook, Twitch, Discord, Spotify
- Generic globe icon for website links
- Consistent 24px sizing throughout

**Background Treatment:**
- Soft gradient overlay: Subtle two-color gradient (not aggressive)
- Alternative: Soft blurred pattern or mesh gradient
- Ensures profile content remains readable and centered

**Footer Section:**
- Compact footer with creator credit or branding
- Small social proof element ("Powered by...")
- Minimal height: py-6, text-center, text-sm

## Interaction Patterns

**Link Behavior:**
- Cards are fully clickable areas (not just text)
- External links open in new tab
- No complex animations - simple hover states only
- Active state: Slight scale or opacity change

**Loading States:**
- Skeleton loaders for profile image and link cards
- Fade-in animation on initial page load

## Responsive Behavior

**Mobile (default):**
- Profile section: Compact with 80-100px avatar
- Links: Full-width stacked cards
- Padding: px-6 for comfortable margins

**Desktop (md: 768px+):**
- Profile section: Larger 120px avatar
- Links: Same stacked layout (maintains focus)
- Container centers with max-w-md
- Increased vertical spacing for breathing room

## Accessibility

- Minimum touch target: 48px height for all interactive elements
- Focus states: Clear outline ring on keyboard navigation
- Alt text for profile image
- Semantic HTML: `<nav>` for links section, `<header>` for profile
- ARIA labels for icon-only elements

## Images

**Profile Picture:**
- Placeholder: Random avatar from UI Avatars API or similar service
- Position: Centered in profile section, top of page
- Size: 120px circular with subtle border
- Treatment: No filters or effects, clean presentation

**Background (Optional):**
- Subtle pattern or gradient - no hero images needed for this app type
- Pattern should complement, not compete with profile content

## Key Design Principles

1. **Mobile-First:** Optimized for vertical scrolling and one-handed use
2. **Clear Hierarchy:** Profile → Links → Footer in distinct visual sections
3. **Tap-Friendly:** All links minimum 56px height with full-card clickability
4. **Visual Cohesion:** Consistent card treatment, spacing, and icon sizing
5. **Performance:** Minimal animations, optimized for quick load times
6. **Scannable:** Easy to identify each social platform at a glance

This design prioritizes clarity, accessibility, and personal branding while maintaining modern aesthetic standards expected in link-in-bio applications.