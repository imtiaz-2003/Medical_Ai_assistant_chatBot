# MediPro AI - Design Guidelines

## Design Approach
**Reference-Based + System Hybrid**: Modern medical SaaS aesthetic inspired by premium healthcare platforms, combined with glassmorphism design trends.

## Color System
- **Primary Gradient**: Blue (#4DA8FF → #0A75E8)
- **Base Colors**: White, Soft Gray
- **Dark Mode**: Purple/Blue tones
- **No specific color assignments needed** - focus on structure and hierarchy

## Typography
- **Font Families**: Poppins (headings, UI elements), Inter (body text, chat messages)
- **Hierarchy**: 
  - Hero/Title: Bold, large scale
  - Chat messages: Medium weight, readable size
  - UI labels: Small, clean

## Layout System
- **Container Width**: 950px max-width, center-aligned
- **Spacing Units**: Tailwind spacing - primary units: 2, 4, 6, 8, 12, 16, 20 (e.g., p-4, m-8, gap-6)
- **Responsive**: Single column on mobile, optimized container on desktop

## Component Library

### Navigation
- Top navbar with logo + app title
- Minimal, clean header with dark/light mode toggle

### Chat Interface
- **Main Container**: Rounded 2xl corners, glassmorphism effect (backdrop-blur + transparency), floating shadow
- **Chat Bubbles**: 
  - User messages: Align right
  - Bot messages: Align left, include avatar
  - Rounded corners, subtle shadows
- **Input Bar**: Sticky bottom position, rounded, includes send button
- **Scrollable Area**: Custom scrollbar styling, auto-scroll to latest message

### Interactive Elements
- **Category Chips**: Quick-select health topics (Fever, Skin, Diet, Stress, Pain, Sleep, Medicine) - pill-shaped buttons with hover glow
- **Buttons**: Rounded, gradient backgrounds for primary actions, ghost style for secondary
- **Toast Notifications**: Custom-built slide-in notifications from top-right
- **Modal**: "About MediPro AI" overlay with backdrop blur

### Special Features
- **Typing Indicator**: Animated dots showing bot is responding
- **Loading Skeleton**: Animated placeholder during bot response generation
- **Medical Disclaimer**: Prominent notice banner about information purposes
- **Message Actions**: Copy icon, download chat as PDF button
- **Welcome Message**: Animated greeting on first load

## Animations
- **Page Load**: Smooth fade-in for main container, slide-up effect
- **Chat Bubbles**: 
  - User messages slide from right
  - Bot messages slide from left
  - Fade-in opacity transition
- **Buttons**: Scale on hover, shadow intensification, pulse effect on send button
- **Mode Toggle**: Smooth color transition between light/dark modes
- **Border**: Animated gradient border around chat container
- **All transitions**: 200-300ms duration for snappiness

## Accessibility
- Proper ARIA labels for chat interface
- Keyboard navigation support
- Focus states on interactive elements
- Readable contrast ratios maintained

## Images
**No hero image required** - This is a chat-focused application. The interface centers on the chat container with glassmorphism effects. Optional small logo/icon in navbar.

## Key Design Principles
1. **Glassmorphism**: Frosted glass effects with blur and transparency
2. **Medical Professionalism**: Clean, trustworthy aesthetic
3. **Smooth Interactions**: All state changes animated
4. **Responsive First**: Mobile-optimized chat experience
5. **Visual Hierarchy**: Clear separation between user/bot messages, prominent CTAs

## Footer
Minimal footer with copyright notice, simple text-based layout