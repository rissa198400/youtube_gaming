# YouTube Gaming T6V App - Design Guidelines (Android TV)

## Design Approach
**System**: Android TV 10-Foot UI Gaming Interface
**Rationale**: Optimized for viewing from 10 feet away on large screens with remote control navigation. Emphasizes large, readable elements, clear focus indicators, and horizontal scrolling patterns common to TV interfaces.

## Core Design Principles
1. **10-Foot UI**: All text and elements sized for comfortable viewing from 10 feet away
2. **Remote Control First**: Spatial navigation with clear focus states for D-pad control
3. **Content Dominance**: Large video cards and game thumbnails optimized for TV screens
4. **Horizontal Scrolling**: TV-native carousel patterns for content browsing
5. **Simplified Interaction**: Minimal text input, focus on browsing and playback

## Color Palette

**Dark Mode Foundation**
- Background Primary: `222 15% 10%` (deep charcoal)
- Background Secondary: `222 15% 14%` (elevated surfaces)
- Background Tertiary: `222 12% 18%` (cards, panels)

**Accent Colors**
- Primary Accent: `340 75% 55%` (vibrant red-pink for CTAs, live indicators)
- Secondary Accent: `265 85% 65%` (electric purple for highlights, hover states)
- Success/Live: `142 70% 50%` (bright green for live stream indicators)

**Text Colors**
- Primary Text: `0 0% 95%` (high contrast white)
- Secondary Text: `0 0% 65%` (muted gray for metadata)
- Tertiary Text: `0 0% 45%` (subtle gray for timestamps)

## Typography

**Font Families**
- Primary: Inter (headings, UI elements) - 500, 600, 700 weights
- Secondary: Roboto (body text, metadata) - 400, 500 weights

**Type Scale (TV-Optimized)**
- Hero Titles: text-5xl lg:text-6xl font-bold
- Section Headers: text-3xl lg:text-4xl font-semibold
- Card Titles: text-xl lg:text-2xl font-medium
- Body Text: text-lg font-normal
- Metadata: text-base font-normal text-secondary
- Focus Indicator: 4px border with scale transform

## Layout System

**Spacing Primitives**: Larger spacing for TV
- Micro spacing: p-4, gap-4
- Component padding: p-6, p-8
- Section spacing: py-12, gap-12
- Major sections: py-16

**TV Layout System**
- Left Navigation: Vertical sidebar 280px width (always visible)
- Main Content: Full-width horizontal scrolling carousels
- Video Cards: Larger aspect ratio, min-width-[320px] to min-width-[400px]
- Horizontal Carousels: Snap-scroll with visible overflow for next items

## Component Library

**Navigation Sidebar**
- Dark background (bg-secondary) with subtle border-r
- Icon + label navigation items with hover state (bg-tertiary)
- Active state: primary accent left border + colored icon
- Collapse animation on mobile/toggle

**Video Player with Chat Overlay**
- Split layout: 70% video / 30% chat on desktop
- Mobile: Stacked with swipeable chat drawer
- Video controls: Semi-transparent overlay with blur backdrop
- Chat: Scrollable messages with username colors and timestamps

**Game Library Cards**
- Aspect ratio 16:9 thumbnail with gradient overlay
- Hover effect: Scale transform (1.05), overlay with game stats
- Metadata: Game title, viewer count, category tags
- Live indicator: Pulsing red dot with "LIVE" badge

**Notification Center**
- Dropdown panel (max-h-96 overflow-y-auto)
- Notification items: Icon + message + timestamp
- Unread indicator: Primary accent dot
- Categories: Live starts, uploads, community posts

**Search & Filters**
- Prominent search bar: h-12 with rounded-lg
- Advanced filters: Collapsible panel with chip-based selections
- Filter chips: Removable tags with x icon
- Categories: Game genre, content type, sort by trending/recent

**Dashboard Customization**
- Drag-and-drop card reordering
- Widget options: Favorites, Trending, Subscriptions, Categories
- Edit mode toggle with visual feedback
- Persistent user preferences

**Live Stream Controls (Viewing)**
- Theater/Full screen mode toggles
- Quality selector dropdown
- Volume control with mute
- Viewer engagement: Polls, reactions overlay
- Share and clip creation buttons

## Interactive Elements

**Buttons**
- Primary CTA: bg-primary with hover brightness increase
- Secondary: variant="outline" with border-accent
- Icon buttons: Circular with hover bg-tertiary
- Live stream button: Pulsing animation on primary accent

**Thumbnails**
- Corner radius: rounded-lg
- Loading state: Skeleton with shimmer animation
- Overlay gradients: From transparent to black (50% opacity)
- Duration badges: Bottom-right, bg-black/80 text-white

**Cards**
- Background: bg-tertiary with border border-white/10
- Hover: Border color shift to accent, subtle shadow
- Padding: p-4
- Transition: All properties 200ms ease

## TV Interface Specifications

**Screen Optimization**
- Target resolution: 1920x1080 (Full HD TV standard)
- Safe area margins: 5% from all edges
- Focus states: 4px primary-colored border with 1.05x scale
- All interactive elements minimum 80px height

**Remote Control Navigation**
- Spatial navigation: Arrow keys move focus between elements
- Enter/Select: Activate focused element
- Back button: Return to previous screen
- No mouse hover states (only focus states matter)

## Images & Media

**Hero Section**: Full-width banner showcasing featured live streams or tournaments (aspect 21:9, max-h-96)
**Game Thumbnails**: High-quality 16:9 images from YouTube Gaming API
**Streamer Avatars**: Circular 40px-64px depending on context
**Placeholder**: Dark gradient with game controller icon during loading

## Accessibility
- ARIA labels for all interactive elements
- Keyboard navigation: Tab order, focus indicators (ring-2 ring-accent)
- Screen reader announcements for live status changes
- High contrast maintained across all components
- Reduced motion option for animations