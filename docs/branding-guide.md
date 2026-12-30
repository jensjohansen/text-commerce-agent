# TextCommerce Agent Kit — Branding and UX Guide

> Visual identity, color conventions, and UX principles for the TextCommerce Agent Kit portfolio demo.

## 1. Project Identity

| Element | Value |
|---------|-------|
| Project Name | TextCommerce Agent Kit |
| Short Name | TC |
| Type | Portfolio Demo (not a commercial product) |
| License | MIT |
| Tone | Professional, modern, open-source-friendly |
| Audience | Hiring managers, AI engineering peers, code reviewers |

## 2. Color Palette

### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Indigo | #4F46E5 | Primary brand color, logos, headings |
| Dark Slate | #1E293B | Text, borders, backgrounds |
| Light Slate | #F1F5F9 | Backgrounds, cards |
| White | #FFFFFF | Card backgrounds, text on dark |

### Status Colors (Color-Blind Friendly)

| Status | Color | Hex | Icon | Text |
|--------|-------|-----|------|------|
| Available | Green | #22C55E | ✓ | Available |
| Searching | Amber | #F59E0B | ◐ | Searching |
| Error | Red | #EF4444 | ✗ | Error |
| Processing | Blue | #3B82F6 | ↻ | Processing |

> NOTE: Always pair colors with icons or text labels. Never use color alone.

## 3. Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Headings | System sans-serif | 1.5rem - 2rem | 600 |
| Body | System sans-serif | 1rem | 400 |
| Code | Monospace | 0.875rem | 400 |
| Status badges | System sans-serif | 0.75rem | 600 |

## 4. Component Styles

### Status Badge
- Rounded corners: 4px
- Padding: 4px 12px
- Font size: 0.75rem
- Font weight: 600
- Background: status color (20% opacity)
- Text color: status color (80% opacity)
- Border: 1px solid status color (40% opacity)

### Agent Card
- Border: 1px solid #E2E8F0
- Border radius: 8px
- Padding: 16px
- Shadow: none (flat design)
- Hover: slight background change (#F8FAFC)
- Status indicator: top-right corner, color + icon

### Chat Interface
- Message bubbles: rounded corners, indigo for agent, gray for user
- Timestamps: muted gray, smaller font
- Agent response: monospace for tool calls, prose for natural language
- Scroll behavior: auto-scroll enabled for new messages, manual for history

## 5. UX Principles

1. **Readability first.** Clear status indicators, readable fonts, sufficient contrast.
2. **No surprise state changes.** Every agent decision and tool call is logged and visible.
3. **Progressive disclosure.** Chat shows summary; drill-down shows tool call details.
4. **Graceful degradation.** Chat works without MCP (shows last known state).
5. **Accessibility.** Color-blind friendly, screen reader compatible, keyboard navigable.

## 6. Logo Usage

- Primary: Full logo (text "TC" shield + "TextCommerce Agent Kit")
- Favicon: Shield icon only (no text)
- Dark mode: Inverted colors (indigo on dark bg, white shield outline)
- Minimum size: 16x16 pixels (favicon)
- Do not: Stretch, recolor, add effects, or use on busy backgrounds
