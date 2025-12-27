# Design System Documentation

## 🎨 Color Palette

### Background Colors
- **Primary**: `#1a1f2e` - Main background
- **Secondary**: `#252b3b` - Card backgrounds
- **Tertiary**: `#2f3649` - Input backgrounds

### Brand Colors
- **Primary (Teal)**: `#16a3a3` - Main brand color for CTAs
- **Accent (Orange)**: `#e69500` - Accent for highlights

### Text Colors
- **Primary**: `#f5f5f5` - Main text
- **Secondary**: `#b8bbc4` - Muted text
- **Tertiary**: `#888b94` - Very muted text

### Status Colors
- **Success**: `#6bc17d` - Positive actions
- **Warning**: `#f5a623` - Caution states
- **Danger**: `#e74c3c` - Errors/destructive actions
- **Info**: `#4d9de0` - Informational states

## 📐 Spacing System

Uses Tailwind's default spacing scale (4px increments):
- `p-4` = 16px
- `p-6` = 24px
- `p-8` = 32px
- `gap-3` = 12px
- `gap-4` = 16px

## 🔤 Typography

### Fonts
- **Body**: Inter (400, 500, 600, 700)
- **Display**: Poppins (600, 700, 800)

### Scales
- **Display**: 4xl (36px), 3xl (30px), 2xl (24px)
- **Heading**: xl (20px), lg (18px)
- **Body**: base (16px), sm (14px), xs (12px)

## 🎭 Components

### Buttons

#### Variants
- **Primary**: Teal background, white text
- **Secondary**: Gray background, primary text
- **Accent**: Orange background, white text
- **Danger**: Red background, white text

#### Sizes
- **Small**: 48px min-height, smaller padding
- **Medium**: 56px min-height (default)
- **Large**: 64px min-height, larger text

#### States
- Hover: Darker shade + shadow
- Active: Scale down to 0.95
- Disabled: 50% opacity
- Loading: Spinner + disabled state

### Cards

#### Base Card
- Background: `background-secondary`
- Padding: 24px (p-6)
- Border radius: 1rem (rounded-2xl)
- Shadow: Soft shadow

#### Interactive Card
- Same as base + hover effects
- Hover: Medium shadow
- Active: Scale 0.98
- Cursor: pointer

#### Role Card
- Special gradient background
- Min height: 300px
- Centered content
- Flip animation on reveal

### Avatars

#### Sizes
- **Small**: 40px (w-10 h-10)
- **Medium**: 64px (w-16 h-16)
- **Large**: 96px (w-24 h-24)

#### Features
- Circular shape
- Gradient background (color based on name)
- Displays initials (first 2 chars or first char of first/last name)
- Scale-in animation on mount

### Inputs

#### Standard Input
- Height: 56px
- Background: `background-tertiary`
- Border: 2px transparent, changes to primary on focus
- Rounded: xl (12px)

#### Game Code Input
- 6 separate inputs
- Each: 48-56px square
- Centered text, uppercase
- Auto-advance on input
- Paste support
- Error state with red border

### Timers

#### Countdown Timer
- Circular progress indicator
- Three sizes: sm, md, lg
- Animated stroke
- Center displays remaining seconds
- Completes callback when done

## 🎬 Animations

### Standard Animations
- **Fade In**: 0.3s ease-in-out
- **Slide Up**: 0.4s ease-out, translates Y by 20px
- **Scale In**: 0.3s ease-out, scales from 0.9 to 1
- **Flip**: 0.6s ease-in-out, rotateY 360deg

### Micro-interactions
- **Button Press**: Scale to 0.95
- **Card Tap**: Scale to 0.98
- **Modal Enter**: Scale from 0.9 + fade
- **List Items**: Stagger by 0.1s per item

### Haptic Feedback (Mobile)
- Short vibration (10ms) on button press
- Double vibration (50-100-50ms) on role reveal
- Requires user permission

## 📱 Mobile Considerations

### Touch Targets
- Minimum 44px (iOS) / 48px (Android)
- Most interactive elements: 56px
- Generous padding around clickable areas

### Safe Areas
- Utility classes for notch support:
  - `safe-area-top`
  - `safe-area-bottom`
  - `safe-area-left`
  - `safe-area-right`

### Gestures
- No swipe gestures (conflicts with navigation)
- Tap only
- Pull-to-refresh disabled
- Overscroll disabled

### Performance
- Hardware-accelerated animations
- 60fps target
- Lazy loading for images (if added)
- Code splitting per route

## 🌙 Dark Mode

Currently dark mode only. To add light mode:
1. Add color scheme variants in Tailwind config
2. Use `dark:` prefix for dark mode styles
3. Toggle via `<html class="dark">`
4. Store preference in localStorage

## ♿ Accessibility

### Current Implementation
- Semantic HTML
- Focus states on all interactive elements
- Keyboard navigation support
- High contrast ratios (WCAG AA compliant)

### To Improve
- Add ARIA labels
- Screen reader announcements for game state changes
- Keyboard shortcuts
- Reduced motion preference support

## 📏 Breakpoints

Uses Tailwind defaults:
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

Mobile-first approach - base styles are for mobile, use `sm:`, `md:`, etc. for larger screens.

## 🎨 Usage Examples

### Button
\`\`\`tsx
<Button variant="primary" size="lg" fullWidth>
  Click Me
</Button>
\`\`\`

### Card
\`\`\`tsx
<Card interactive selected={isSelected} onClick={handleClick}>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
\`\`\`

### Avatar
\`\`\`tsx
<Avatar name="John Doe" size="md" />
\`\`\`

### Timer
\`\`\`tsx
<CountdownTimer 
  duration={60} 
  onComplete={handleComplete}
  size="lg"
/>
\`\`\`
