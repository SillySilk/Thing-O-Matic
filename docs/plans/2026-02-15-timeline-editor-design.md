# Timeline Editor Redesign: Usability for Non-Technical Users

## Problem

The current 5-step wizard (Start > Scenes > Style > Fine-tune > Export) hides powerful features from users:
- Image/video upload exists in code (`AssetsTab`, `StockMediaTab`, `AIBackgroundTab`) but is **not wired into the wizard flow**
- Scene types like Gallery, ProductShowcase, BeforeAfter support images, but the `SceneContentEditor` only shows text fields
- The `AssetsTab` uses the old `VideoConfigContext`, while the wizard uses `ProjectConfigContext` — they're disconnected
- 18 editor tabs exist as standalone components but none appear in the wizard
- Non-technical users see only text inputs and have no idea the app can handle images, stock media, or AI-generated backgrounds

## Design Decision

Replace the wizard with a **single-page timeline editor** layout, inspired by Canva/CapCut. This is the standard for creative video tools and is immediately familiar to non-technical users.

## Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│  Video Creator                        [Undo] [Redo]     │
├──────────┬──────────────────────┬───────────────────────┤
│          │                      │                       │
│  SCENE   │                      │   PROPERTIES          │
│  LIST    │   LIVE PREVIEW       │   PANEL               │
│  (~200px)│   (flex)             │   (~320px)            │
│          │                      │                       │
│ [Scene1] │   ┌──────────────┐   │  [Content | Media |   │
│ [Scene2] │   │   Player     │   │   Style]              │
│ [Scene3] │   │              │   │                       │
│          │   └──────────────┘   │  (context-sensitive   │
│          │                      │   based on selection)  │
│ [+ Add]  │                      │                       │
├──────────┴──────────────────────┴───────────────────────┤
│  [Media Library]  (collapsible bottom drawer, ~250px)   │
└─────────────────────────────────────────────────────────┘
```

## Left Sidebar: Scene List

Each scene card shows:
- Scene type icon (visual indicator of what kind of scene it is)
- Scene name (editable on double-click)
- Duration badge (e.g. "3.0s")
- Drag handle for reordering
- Delete button (appears on hover)
- Colored accent matching scene background color

Selected scene gets a blue highlighted border.

Bottom of sidebar:
- "+ Add Scene" button (opens existing AddSceneModal)
- Scene count indicator (e.g. "3/5 scenes")

Empty state: friendly message + prominent add button.

## Center: Live Preview

The existing `ProjectVideoPlayer` component — no changes needed.

## Right Sidebar: Properties Panel

Three sub-tabs when a scene is selected:

### Content Tab
Same fields as current `SceneContentEditor`, with UX improvements:
- Better labels (e.g. "How text appears" instead of "Reveal Style")
- Visual selectors where possible (animated thumbnails for reveal styles instead of dropdowns)

### Media Tab (NEW)
Per-scene media management. Shows relevant upload slots based on scene type:
- **All scenes**: Background image, background video (drag-and-drop zone)
- **ProductShowcase**: Product image
- **LogoReveal**: Logo image
- **Gallery**: Multiple image slots
- **BeforeAfter**: Before image + After image
- **Testimonial**: Author photo
- **SplitScreen**: Left image + Right image

Each slot has 3 source buttons:
- **Upload** — file picker (base64 conversion, existing logic)
- **Stock** — inline compact stock search
- **AI** — inline AI generation with style picker
- **From Library** — pull from global media library

### Style Tab
Per-scene overrides:
- Background pattern (solid, gradient, noise, grid, stripes)
- Color overrides (primary, secondary, accent — defaults to global)
- Text effect (stroke, shadow, glow, gradient)
- Animation style (smooth, bouncy, sharp, elastic, linear)

### When No Scene Selected: Global Settings
Tabs change to:
- **Colors & Fonts** — global palette, font family, weight
- **Format** — aspect ratio picker
- **Audio** — background music URL, volume, fade controls
- **Export** — render button and settings

## Bottom Drawer: Global Media Library

Collapsible panel:
- **Collapsed**: Thin bar showing "Media Library (N items)" + expand arrow
- **Expanded**: ~250px height with 3 tabs:
  - **My Uploads** — grid of thumbnails, click to assign to selected scene slot, delete on hover
  - **Stock Search** — search bar + results grid (Pexels/Unsplash/Pixabay via existing `stockMedia.ts`)
  - **AI Generate** — prompt input + 10 style options (via existing `imageGeneration.ts`), results as thumbnails

### Assignment Flow
1. Select scene in left sidebar
2. In right panel Media tab, click a media slot
3. Slot highlights as "waiting for media"
4. Click any image in bottom library → assigned to that slot
5. Or use inline Upload/Stock/AI buttons directly (skips library)

## Responsive Behavior

- **Desktop (1024px+)**: Full 3-column layout as described
- **Mobile/Tablet (<1024px)**: Stack vertically — preview on top, tab bar to switch between Scenes, Properties, and Media Library

## What Changes

### New Components
- `EditorShell.tsx` — replaces `WizardShell.tsx` as main layout
- `SceneListSidebar.tsx` — left sidebar scene list
- `PropertiesPanel.tsx` — right sidebar with sub-tabs
- `MediaTab.tsx` — per-scene media management (new, wired to ProjectConfigContext)
- `SceneStyleTab.tsx` — per-scene style overrides
- `GlobalSettingsPanel.tsx` — global settings (replaces FineTuneStep content)
- `MediaLibraryDrawer.tsx` — bottom collapsible media library

### Modified Components
- `SceneContentEditor.tsx` — improved labels and visual selectors
- `page.tsx` — render `EditorShell` instead of `WizardShell`

### Preserved (no changes)
- All 14 scene components in `lib/scenes/`
- `ProjectConfigContext` and all its state management
- `ProjectVideoPlayer`
- `AddSceneModal`
- `DynamicComposition` and Remotion rendering
- All services (`stockMedia.ts`, `imageGeneration.ts`, `audioLibrary.ts`)
- All types and utilities

### Retired
- `WizardShell.tsx`, `StepNavigation.tsx`
- `StartStep.tsx`, `ScenesStep.tsx`, `StyleStep.tsx`, `FineTuneStep.tsx`, `ExportStep.tsx`
- Old `AssetsTab.tsx` (replaced by new MediaTab wired to ProjectConfigContext)

## Data Model

No changes to `ProjectConfig`, `SceneDefinition`, `SceneConfig`, or any types. The scene config interfaces already support all the image/media fields. We're just building UI that actually exposes them.

The key connection is adding media fields (backgroundImage, backgroundVideo, productImage, logoUrl, etc.) to the `SceneConfig` updates via `onUpdateSceneConfig` — the same function the wizard already uses for text content.
