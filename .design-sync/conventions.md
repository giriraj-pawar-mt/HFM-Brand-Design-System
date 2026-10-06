# Harris Farm Handheld UI Design System

This design system provides components optimized for **one-handed operation on Zebra TC501 devices** (4.3" OLED displays). All components follow WCAG AAA accessibility standards and are designed for retail environments.

## Setup & Wrapping

All components inherit styles from the `tokens` package. No wrapper required—import and use directly.

```tsx
import { Layout, Header, Content, Button } from '@harrisfarm/handheld-ui-system';

export function App() {
  return (
    <Layout>
      <Header title="TASK" subtitle="Location info" />
      <Content>
        {/* Content here */}
      </Content>
      <Actions>
        <Button variant="primary" size="lg" fullWidth>
          ACTION
        </Button>
      </Actions>
    </Layout>
  );
}
```

## Color & Styling Idiom

This system uses **semantic color tokens** via props. Style via component variants, not custom CSS.

### Color Tokens
- `success`: `#27ae60` — Primary actions, confirmations
- `error`: `#e74c3c` — Destructive actions, errors
- `secondary`: `#bdc3c7` — Secondary actions, hints
- `textDark`: `#1a1a1a` — Body text (7:1 contrast on light backgrounds)
- `backgroundLight`: `#f5f5f5` — Default background

### Component Variants
Each component uses semantic variants instead of color props:

```tsx
// Button
<Button variant="primary">ACTION</Button>       // green
<Button variant="secondary">CANCEL</Button>    // gray
<Button variant="destructive">DELETE</Button>  // red

// Card
<Card variant="default">Default style</Card>
<Card variant="outlined">With border</Card>
<Card variant="elevated">With shadow</Card>
```

## Typography

All text sizes meet **WCAG AAA contrast requirements** (7:1 minimum on critical data).

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| Header (`<Header>`) | 18-20pt | Bold | Screen title |
| Body text | 14pt | Regular | Primary content |
| Labels | 11-12pt | Regular | Secondary info |
| Hints | 10pt | Regular | Disabled/gray text |

Font family: `Arial`, `Roboto`, `Helvetica` (sans-serif). No custom fonts—ensures reliability on embedded Android.

## Component Library

### Layout Components

- **`Layout`**: Flex container for full screen (100vh height)
- **`Header`**: Top section (50px) with title and optional subtitle
- **`Content`**: Main scrollable area (flex: 1)
- **`SecondaryInfo`**: Status bar (80px) for counters and hints
- **`Actions`**: Bottom button container with mandatory padding

### Interactive Components

- **`Button`** 
  - Variants: `primary` (green), `secondary` (gray), `destructive` (red)
  - Sizes: `sm` (44px), `md` (60px), `lg` (70px) — always fullWidth recommended
  - Haptic feedback: 100ms pulse on tap (implement via device APIs)

- **`Card`**
  - Wraps info blocks; use `CardTitle` + `CardContent` for structure
  - Variants control background and borders

## Touch & Motor Accessibility

1. **Minimum button size**: 60px height (44px bare minimum)
2. **Spacing**: 8px minimum between tappable elements
3. **No gestures**: Single tap only (no swipe, pinch, double-tap required)
4. **Undo available**: All destructive actions are reversible

Example button layout:
```tsx
<Actions spacing="normal">  {/* 16px gap */}
  <Button variant="secondary" size="lg" fullWidth>NO</Button>
  <Button variant="destructive" size="lg" fullWidth>YES</Button>
</Actions>
```

## Feedback Patterns

### Haptic (Implement in app layer)
- **Tap**: 100ms pulse
- **Success**: 200ms pulse (on-off-on pattern)
- **Error**: 3× quick pulses

### Visual
- Button highlight on tap (100ms transition)
- Status colors coded three ways: icon + text + color
- Never use color alone

Example:
```tsx
// ✓ GOOD: Icon + text + color
<Card>
  <span style={{ color: '#27ae60' }}>✓ READY</span>
</Card>

// ❌ BAD: Color only
<div style={{ backgroundColor: '#27ae60' }} />
```

## Screen Structure (600×800px typical)

```
Header (50px)
├── Title (18pt bold)
├── Optional subtitle (12pt gray)

Content (flex: 1)
├── Scrollable area
├── Cards, lists, data display
├── Text sizes: 14-20pt

SecondaryInfo (80px)
├── Counters, timestamps, hints
├── 11-12pt gray text

Actions (70px)
├── PRIMARY button (full width, 70px tall)
├── Optionally: Secondary button (60px)
```

## Dark Mode (Warehouse/Deli)

Use CSS `@media (prefers-color-scheme: dark)` to provide dark backgrounds:

```css
@media (prefers-color-scheme: dark) {
  body {
    background-color: #2c3e50;
    color: #ecf0f1;
  }
}
```

## Offline-First Patterns

- All components are stateless (bring your own state)
- Implement cache + sync in your app layer
- Status indicators (3 ways: icon + text + color) for sync state

Example:
```tsx
<SecondaryInfo>
  {syncPending ? (
    <>
      <span style={{ color: '#e67e22' }}>⏳ SYNCING</span>
    </>
  ) : (
    <>
      <span style={{ color: '#27ae60' }}>✓ UPDATED</span>
    </>
  )}
</SecondaryInfo>
```

## Testing Checklist

- [ ] All buttons and links are ≥60px tall
- [ ] Text readable at arm's length (30-50cm)
- [ ] Contrast 7:1 on critical elements (WCAG AAA)
- [ ] No color-only status indicators
- [ ] Works with gloved touch (capacitive)
- [ ] One task per screen (no overwhelming lists)
- [ ] All interactive elements have clear labels

## Quick Build Example

A full screen for item scanning:

```tsx
import { Layout, Header, Content, Button, Card, CardTitle, CardContent, Actions, SecondaryInfo } from '@harrisfarm/handheld-ui-system';

export function ScanScreen() {
  const [count, setCount] = useState(0);

  return (
    <Layout>
      <Header title="STOCKTAKE: Aisle 3B" subtitle="Ready to scan" />
      <Content>
        <Card variant="elevated">
          <CardTitle>SCANNED: {count} items</CardTitle>
          <CardContent>
            Expected: 47 | Variance: {count - 47}
          </CardContent>
        </Card>
      </Content>
      <SecondaryInfo>
        Press SCAN button or tap below to continue
      </SecondaryInfo>
      <Actions>
        <Button variant="primary" size="lg" fullWidth onClick={() => setCount(count + 1)}>
          SCAN NEXT ITEM
        </Button>
      </Actions>
    </Layout>
  );
}
```

## Resources

- **Design Guide**: `/Users/giriraj.pawar/Downloads/HANDHELD_UI_DESIGN_GUIDE.md` (full specifications)
- **Tokens**: `src/tokens/index.ts` (all colors, sizes, spacing)
- **Storybook**: Run `npm run storybook` to browse components
- **Accessibility**: WCAG 2.1 Level AAA (7:1 contrast, 14pt+ body, no color-only indicators)
