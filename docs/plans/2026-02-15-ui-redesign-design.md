# UI Redesign: General-Purpose Video Creator

## Problem

The app was built as a Thing-O-Matic product ad generator but needs to be a general-purpose video creation tool. Key issues:
- Hardcoded 3-scene ad structure (Hook/Problem → Action/Solution → Brand/CTA)
- Hardcoded Thing-O-Matic device SVG and cleaning-specific vocabulary
- 18 flat tabs in customization panel - overwhelming and unguided
- 3-panel layout wastes space, tiny preview area
- No template selection for graphic/scene types
- Input doesn't match output (hardcoded text appears that user didn't enter)

## Design Decisions

1. **Scene-as-building-block architecture** - each scene type defines its own inputs
2. **Wizard/stepper UI** - guided 5-step flow replaces 18 tabs
3. **Flexible 1-5 scenes** - users compose their own sequence
4. **Full rename** of all hardcoded ad/cleaning vocabulary to generic terms
5. **User media + graphic library** for scene visuals
6. **Templates = pre-assembled scene sequences** (not just style variations)

## Data Architecture

### New ProjectConfig (replaces VideoConfig)

```
ProjectConfig
├── format: { aspectRatio, fps }
├── globalStyle: { animationStyle, defaultFont, defaultFontWeight, defaultColors }
├── audio: { backgroundMusicUrl, volume, fadeIn, fadeOut, musicStartFrom }
├── scenes: SceneDefinition[]  ← ordered array, 1-5 scenes
│   Each scene: { id, type, name, duration, config: SceneConfig }
└── transitions: TransitionConfig[]  ← one between each scene pair
```

Per-scene content lives in SceneConfig (already exists with 14 type-specific interfaces).
Global config shrinks to format, audio, and shared style defaults.

### Templates become:

```
Template {
  id, name, description, category, thumbnail
  scenes: SceneDefinition[]
  globalStyle: GlobalStyle
}
```

Categories: "Product Ad", "Social Media", "Event", "Personal", "Presentation", "Creative"

## UI Layout

### Desktop
- Left ~60%: Live preview (always visible)
- Right ~40%: Wizard panel with step navigation

### Mobile
- Preview stacks on top, wizard below

### 5 Wizard Steps

**Step 1: Start** - Pick template or start blank
**Step 2: Scenes** - Add/remove/reorder scenes, edit per-scene content inline
**Step 3: Style** - Colors, fonts, animation feel, transitions
**Step 4: Fine-tune** - Advanced per-scene settings, timing, audio, assets
**Step 5: Export** - Format, quality, render, download

Navigation: horizontal progress bar, click any completed step, Next/Back buttons.

## Composition Renderer

Replace AdComposition with DynamicComposition:
- Loops through projectConfig.scenes
- Looks up SCENE_COMPONENTS[scene.type] from existing registry
- Wraps each in Remotion <Sequence> with correct from/duration
- Applies transitions between sequences
- Adds global Audio track

### Removed
- AdComposition.tsx, Scene1Chaos.tsx, Scene2Solution.tsx, Scene3Zen.tsx, DeviceSVG.tsx

### Kept
- All 14 scene components in lib/scenes/
- TransitionWrapper, animation utilities, text effects, font loading

## Existing Scene Library (14 types)

| Type | Category | Inputs |
|------|----------|--------|
| Text Reveal | text | text, fontSize, revealStyle, highlightWords |
| Split Screen | visual | layout, leftContent, rightContent, dividerColor |
| Product Showcase | visual | productImage, productName, features, glow, rotation |
| Feature List | text | features[], layout, staggerDelay, showCheckmarks |
| Countdown | data | startNumber, endNumber, format, prefix, suffix |
| Testimonial | text | quote, author, authorTitle, authorImage |
| Call to Action | branding | headline, buttonText, buttonColor, urgencyText |
| Transition | transition | style, direction, color, duration |
| Logo Reveal | branding | logoUrl, logoText, revealStyle, tagline |
| Statistics | data | stats[], layout, animateNumbers |
| Before/After | visual | beforeImage, afterImage, transitionStyle |
| Gallery | visual | images[], layout, columns, showCaptions |
| Particles | visual | particleCount, pattern, speed, centerText |
| Kinetic Typography | text | words[], layout, fontVariation, colorVariation |
