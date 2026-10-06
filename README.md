# Harris Farm Handheld UI Design System

> Design system for retail applications on Zebra TC501 handheld devices

This design system provides React components optimized for **one-handed operation, gloved input, and warehouse/retail floor usability**. All components follow WCAG AAA accessibility standards and are designed specifically for Harris Farm Markets' retail operations.

## Features

- **Mobile-first**: Optimized for 4.3" OLED displays (Zebra TC501)
- **Accessible**: WCAG AAA contrast ratios (7:1), large touch targets (60px+), no required gestures
- **Offline-capable**: Components are stateless and work in offline-first architectures
- **React + TypeScript**: Full type safety, modern React patterns
- **Storybook**: Interactive component documentation and visual testing
- **Multi-sensory feedback**: Icon + text + color for all status indicators

## Getting Started

### Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run Storybook to view and test components:

```bash
npm run storybook
```

Opens at `http://localhost:6006` with a mobile viewport preset (Zebra TC501 size).

### Building

```bash
npm run build
```

Generates:
- `dist/index.js` — Bundled component library
- `dist/index.d.ts` — TypeScript declarations

### Type Checking

```bash
npm run type-check
```

## Component Library

### Layout

- **`Layout`** — Full-screen flex container
- **`Header`** — Top section with title and subtitle
- **`Content`** — Main scrollable content area
- **`SecondaryInfo`** — Status bar for counters and hints
- **`Actions`** — Bottom button container

### Interactive

- **`Button`** — Primary, secondary, and destructive variants; sizes: sm/md/lg
- **`Card`** — Information container with optional title and content
  - **`CardTitle`** — Heading for card
  - **`CardContent`** — Content wrapper

### Design Tokens

All styling is controlled via semantic tokens in `src/tokens/index.ts`:

- **Colors**: `success`, `error`, `secondary`, `textDark`, `backgroundLight`, etc.
- **Typography**: Font sizes (10-24pt), weights (regular/bold), line heights
- **Spacing**: xs (4px) through xxl (32px)
- **Sizes**: Button dimensions, touch targets, screen sections
- **Feedback**: Haptic patterns, audio frequencies, visual timings

## Design Patterns

### Stocktake (Scan & Confirm)

```tsx
<Layout>
  <Header title="STOCKTAKE: Aisle 3B" subtitle="Status: Ready" />
  <Content>
    <Card variant="elevated">
      <CardTitle>SCANNED: 23 items</CardTitle>
      <CardContent>Expected: 47 | Variance: -24</CardContent>
    </Card>
  </Content>
  <SecondaryInfo>Press SCAN button or tap below</SecondaryInfo>
  <Actions>
    <Button variant="primary" size="lg" fullWidth>SCAN NEXT ITEM</Button>
  </Actions>
</Layout>
```

### Confirmation Modal

```tsx
<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
  <Card style={{ maxWidth: '400px' }}>
    <h2>⚠ CONFIRM ACTION</h2>
    <p>Discard this order?</p>
    <Actions spacing="compact">
      <Button variant="secondary" size="lg" fullWidth>NO, GO BACK</Button>
      <Button variant="destructive" size="lg" fullWidth>YES, DISCARD</Button>
    </Actions>
  </Card>
</div>
```

## Accessibility

### WCAG AAA Compliance

- ✓ 7:1 contrast ratio on all text (44/1 on critical elements)
- ✓ 14pt+ body text (12pt minimum for hints)
- ✓ 60px+ touch targets (8px minimum spacing)
- ✓ No required gestures (single tap only)
- ✓ Icon + text + color (never color alone)

### Keyboard & Hardware Buttons

- Hardware SCAN button maps to camera/RFID
- PTT button for voice communication
- Back button returns to task list
- All critical actions accessible via keyboard

### Screen Reader Support

Every interactive element includes:
- Clear `contentDescription` labels
- Role announcements
- Status change notifications

## Workflow Examples

See `.design-sync/conventions.md` for complete examples and implementation patterns.

## Testing

### Visual Testing

1. Open Storybook: `npm run storybook`
2. Resize browser to Zebra TC501 viewport (720×1280px)
3. Test each story with:
   - Gloved finger simulation (touch targets)
   - Color blindness simulator (Coblis.io)
   - Screen reader (TalkBack on Android, VoiceOver on iOS)

### Type Checking

```bash
npm run type-check
```

## Device Specifications

| Feature | Spec |
|---------|------|
| **Screen** | 4.3" OLED, 720×1280px |
| **Touch** | Capacitive + glove-mode |
| **Buttons** | SCAN (left), PTT (right), Back, Volume |
| **RFID** | ~1m range (3-5m in cradle) |
| **Battery** | 5000mAh, 8-12hrs typical |
| **Temp** | -10°C to 50°C (cold-room rated) |

## Contributing

When adding components:

1. Create component file in `src/components/`
2. Export from `src/components/index.ts`
3. Add TypeScript props interface
4. Create `.stories.tsx` file with examples
5. Test in Storybook
6. Document in README

## Conventions

See `.design-sync/conventions.md` for:
- Setup and wrapping patterns
- Styling idiom (color tokens, variants)
- Typography scales
- Touch and motor accessibility
- Feedback patterns
- Screen structure

## Links

- **Design Guide**: `/Users/giriraj.pawar/Downloads/HANDHELD_UI_DESIGN_GUIDE.md`
- **Storybook**: Run `npm run storybook` (localhost:6006)
- **Tokens**: `src/tokens/index.ts`
- **Conventions**: `.design-sync/conventions.md`

## License

Internal use only — Harris Farm Markets
