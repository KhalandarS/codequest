# Design Guidelines: Gamified Coding Practice Platform

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from Duolingo's gamification mastery, Linear's clean productivity UI, and GitHub's developer-focused design patterns. This creates an engaging educational platform that balances playful motivation with professional code practice.

**Core Principles**:
1. **Progress Celebration** - Visual rewards for achievements without distraction
2. **Developer-First Code Experience** - Clean, focused editor environment
3. **Clear Learning Hierarchy** - Guide students through challenges intuitively
4. **Motivational Consistency** - Persistent gamification elements that inspire daily practice

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary**: Inter (headings, UI elements, navigation) - weights 400, 600, 700
- **Code**: JetBrains Mono (code editor, inline code) - weights 400, 500
- **Accent**: Lexend (gamification elements, level badges, stats) - weights 500, 600

**Type Scale**:
- Hero/Page Titles: text-4xl md:text-5xl, font-bold
- Section Headers: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl, font-semibold
- Body Text: text-base, font-normal
- Captions/Meta: text-sm, font-medium
- Code: text-sm font-mono

---

## Layout System

**Spacing Philosophy**: Use Tailwind units **2, 4, 8, 12, 16, 20** for consistent rhythm.

**Container Strategy**:
- App Container: max-w-7xl mx-auto px-4 md:px-8
- Content Cards: max-w-4xl
- Code Editor: Full-width within container (no max-width constraint)
- Sidebar Navigation: w-64 (desktop), full-width mobile drawer

**Grid Patterns**:
- Problem Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4
- Leaderboard: Single column with max-w-2xl
- Admin Dashboard: grid-cols-1 lg:grid-cols-12 (8/4 split for main content/sidebar stats)

---

## Component Library

### Navigation & Layout

**Top Navigation Bar**:
- Fixed position with backdrop-blur effect
- Height: h-16
- Content: Logo (left), streak indicator (center-left), XP badge (center-right), profile dropdown (right)
- Icons: Heroicons via CDN
- Spacing: px-4 md:px-8, items-center justify-between

**Sidebar (Desktop Only)**:
- Fixed left sidebar: w-64, h-screen, pt-20 (below nav)
- Navigation items: py-3 px-4, rounded-lg hover state, active indicator
- Sections: Dashboard, Daily Problem, All Problems, Leaderboard, Profile, Settings
- Bottom element: Level progress card with circular progress indicator

### Student Dashboard

**Stats Overview Cards** (top section):
- Grid: grid-cols-2 md:grid-cols-4 gap-4
- Card structure: p-6, rounded-xl, shadow-sm
- Elements: Icon (h-8 w-8), Label (text-sm), Value (text-3xl font-bold), Trend indicator (text-xs)
- Stats: Current Level, Total XP, Problems Solved, Current Streak

**Streak Calendar**:
- Inspired by GitHub contribution graph
- 7-day horizontal layout: grid-cols-7 gap-2
- Each day: Rounded square (aspect-square), states: empty/partial/complete
- Labels: Days of week (text-xs) below squares
- Container: max-w-md, p-6, rounded-xl

**Recent Activity Feed**:
- Vertical timeline with connector lines
- Each item: flex gap-4, py-4, border-b last:border-0
- Content: Achievement icon + timestamp + description
- Height: max-h-96 overflow-y-auto

### Problem Display

**Problem Card** (in grid):
- Structure: p-6, rounded-xl, border, shadow-sm hover:shadow-md transition
- Top: Difficulty badge (pill-shaped, px-3 py-1, text-xs font-semibold, rounded-full)
- Title: text-lg font-semibold, mt-3
- Description: text-sm, line-clamp-2, mt-2
- Footer: flex justify-between items-center, mt-4
  - Tags: flex gap-2 with tag pills
  - Status icon: Checkmark if solved
- Hover: Subtle scale transform (hover:scale-[1.02])

**Problem Detail Page**:
- Split layout: grid-cols-1 lg:grid-cols-2 gap-8
- Left Panel:
  - Problem title: text-3xl font-bold
  - Difficulty + tags row: flex gap-2, mt-2
  - Description: prose max-w-none, mt-8
  - Examples section: Each example in p-4 rounded-lg border
  - Constraints: mt-8, list with disc markers
- Right Panel:
  - Sticky: sticky top-20
  - Code editor wrapper: h-[600px], rounded-xl, overflow-hidden, border
  - Submit button: Full-width, py-3, rounded-lg, font-semibold, mt-4
  - Test results panel: mt-4, max-h-48, overflow-y-auto

### Code Editor

**Editor Container**:
- Monaco Editor integration (via CDN)
- Height: h-full (within wrapper)
- Language selector: Dropdown in top-right, absolute top-2 right-2
- Theme toggle: Adjacent to language selector
- Line numbers enabled
- Syntax highlighting for Python, JavaScript, C++, Java

**Submission Results**:
- Test case list: space-y-2
- Each test case: flex justify-between items-center, p-3, rounded-lg, border
  - Left: Test case number + input preview
  - Right: Status badge (Pass/Fail) with icon
- Error display: p-4, rounded-lg, font-mono text-sm, mt-4

### Gamification Elements

**Level Badge**:
- Circular design: w-20 h-20 md:w-24 md:h-24
- Concentric circles showing progress
- Center: Level number (text-2xl font-bold)
- Outer ring: SVG circle with stroke-dasharray for progress
- Label below: "Level X: [Title]" (text-sm font-semibold)

**XP Progress Bar**:
- Container: h-2 md:h-3, rounded-full, overflow-hidden
- Progress fill: Transition all duration-500
- Label: Above bar showing "1,250 / 2,000 XP" (text-xs)

**Achievement Badge**:
- Card: p-4, rounded-xl, border, text-center
- Icon container: w-16 h-16, mx-auto, rounded-full, flex items-center justify-center
- Icon: Heroicons trophy/star/badge (h-8 w-8)
- Title: text-sm font-semibold, mt-3
- Locked state: opacity-40 with lock icon overlay

**Leaderboard**:
- Table-free design: Vertical stack of cards
- Each entry: flex items-center justify-between, p-4, rounded-lg, hover:shadow
  - Left: Rank badge (w-8 h-8, rounded-full, text-center), avatar, name
  - Right: XP count (text-lg font-bold)
- Top 3: Enhanced with larger cards, gold/silver/bronze visual treatment
- Current user: Border highlight, scroll-into-view on load

### Admin Dashboard

**Problem Upload Form**:
- Multi-step wizard with progress indicator
- Steps: Details → Description → Test Cases → Review
- Progress bar: h-1, mb-8, rounded-full
- Form sections: space-y-6
- Input groups: Label (text-sm font-medium, mb-2), input/textarea (w-full, p-3, rounded-lg, border)
- Test case builder: Repeatable card component with "Add Test Case" button
- Action buttons: Fixed bottom bar with Cancel/Previous/Next/Submit

**Analytics Cards**:
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Chart containers: aspect-video, p-6, rounded-xl
- Metrics: Total Problems, Active Users, Avg. Completion Rate, Popular Topics
- Chart library: Chart.js via CDN for line/bar charts

---

## Interaction Patterns

**Animations** (minimal, purposeful):
- Page transitions: None (instant)
- Card hovers: transform scale-[1.02] transition-transform
- Button clicks: Active state with slight scale-down
- Achievement unlocks: Subtle confetti animation (particles.js) for major milestones only
- Progress updates: Smooth transitions (transition-all duration-500)

**Loading States**:
- Code execution: Spinner in submit button with "Running Tests..." text
- Problem feed: Skeleton cards matching final card structure
- Leaderboard updates: Shimmer effect on rows

**Empty States**:
- No problems solved: Illustration + "Start your coding journey" CTA
- No streak: Calendar with "Build your first streak" message
- Empty leaderboard: "Be the first to solve a problem!"

---

## Responsive Behavior

**Breakpoints**:
- Mobile: Default (< 768px) - Stack all layouts, drawer navigation
- Tablet: md: (768px+) - Two-column grids, sticky sidebar appears
- Desktop: lg: (1024px+) - Three-column grids, split problem view

**Mobile Optimizations**:
- Hide sidebar, show hamburger menu
- Stack code editor below problem description
- Reduce stat card grid to 2 columns
- Collapsible sections for problem constraints/examples

---

## Icons & Assets

**Icon Library**: Heroicons (outline for navigation, solid for badges/status)
- Via CDN: https://cdn.jsdelivr.net/npm/heroicons@2.0.0/

**Key Icons**:
- Navigation: home, chart-bar, code-bracket, trophy, user-circle
- Status: check-circle (solved), lock (locked), clock (in-progress)
- Actions: play (run code), paper-airplane (submit), cog (settings)
- Gamification: fire (streak), star (XP), shield (level), gift (achievement)

**Images**:
- Profile avatars: Circular, w-10 h-10 standard, w-20 h-20 for profile pages
- Achievement illustrations: SVG illustrations for unlocked badges (unDraw style)
- Empty state graphics: Coding-themed illustrations (80-100px height)

---

## Accessibility

- All interactive elements: min-height/width of 44px touch target
- Form inputs: Associated labels with for/id, aria-labels for icon buttons
- Focus indicators: Visible ring-2 ring-offset-2 on all focusable elements
- Color contrast: Text meets WCAG AA standards (tested without color specifications)
- Keyboard navigation: Tab order follows visual hierarchy, escape closes modals
- Screen reader: aria-live for XP updates, role="status" for submission results