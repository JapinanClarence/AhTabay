# Claude.md

# AhTabay! — UI Design System & Implementation Guidelines

> **Brand line:** Asa ta, bay?  
> **Product promise:** Your next adventure starts here.  
> **Design direction:** A friendly, modern travel companion with subtle Cebuano personality.

This document defines the visual and interaction standards for the AhTabay! mobile application. Use it as the source of truth when designing or implementing screens and reusable components.

---

## 1. Brand foundation

AhTabay! is a travel-planning app for individual travelers. The brand should feel:

- **Friendly:** welcoming and easy to approach, never childish.
- **Adventurous:** curious and optimistic, without looking like an extreme-sports brand.
- **Local:** retain a light Cebuano identity without making the product difficult for non-Cebuano speakers.
- **Modern:** clean, polished, and dependable.
- **Practical:** planning, maps, and itinerary information must remain easy to scan.

The core brand idea is **a journey that starts with a question and ends with an experience**.

Do not make the interface look like a generic tropical tourism app. Avoid overusing palm trees, beach motifs, map-pin illustrations, gradients, or decorative travel clichés.

## 2. Logo and brand mark

### Primary wordmark

Use the name **AhTabay!** with the tagline **Asa ta, bay?** where appropriate.

- Use a rounded geometric sans-serif style.
- Keep the exclamation mark as part of the wordmark.
- Prefer a custom or carefully kerned wordmark over plain unmodified text when producing final brand assets.
- Use the primary brand teal on light backgrounds and a light neutral on dark backgrounds.

### App icon concept

Use a simple **route + destination** symbol:

- A curved or dotted route leading toward a destination marker.
- Rounded geometry and minimal detail.
- The mark must remain legible at small app-icon sizes.
- Use Coastal Teal as the main field and Adventure Orange for the destination accent.
- Do not rely on tiny lettering inside the icon.

The logo is a brand asset, not a substitute for functional navigation icons. Keep the app icon and in-app iconography visually consistent but distinct.

## 3. Color palette

Use the following palette consistently. Do not introduce new brand colors without updating this document.

| Token                             | Hex       | Intended use                                                     |
| --------------------------------- | --------- | ---------------------------------------------------------------- |
| `brand.primary` / Coastal Teal    | `#176D70` | Primary buttons, active navigation, selected states, key actions |
| `brand.accent` / Adventure Orange | `#F4A64A` | Highlights, destination markers, badges, small emphasis          |
| `surface.canvas` / Sand           | `#F4F0E7` | Main light-theme screen background                               |
| `text.primary` / Deep Forest      | `#183E43` | Main text and high-emphasis headings                             |
| `surface.secondary` / Seafoam     | `#DDEAE4` | Secondary cards, subtle panels, selected filters                 |
| `surface.card` / White            | `#FFFFFF` | Cards, sheets, input surfaces                                    |
| `text.secondary`                  | `#64736F` | Supporting text and metadata                                     |
| `border.subtle`                   | `#E3E7E2` | Dividers, input borders, card outlines                           |
| `state.success`                   | `#287A58` | Success feedback                                                 |
| `state.warning`                   | `#A96818` | Warning feedback                                                 |
| `state.error`                     | `#B54747` | Error feedback                                                   |
| `state.info`                      | `#326C9A` | Informational feedback                                           |

### Color usage rules

- Use Coastal Teal for primary actions and selected states.
- Use Adventure Orange sparingly. It is an accent, not a second primary color.
- Use Sand for the light-theme canvas and White for elevated content surfaces.
- Use Deep Forest for primary text; do not use teal or orange for long paragraphs.
- Use Seafoam for low-emphasis supporting surfaces, not for every card.
- Do not place white text on Adventure Orange. Use Deep Forest text on orange surfaces.
- Never communicate status using color alone; include text, an icon, or another clear indicator.
- Verify text contrast for all combinations. If a combination is difficult to read, use a darker/lighter accessible variant rather than forcing the brand color.

### Suggested semantic tokens

```ts
export const colors = {
  brand: {
    primary: "#176D70",
    accent: "#F4A64A",
  },
  surface: {
    canvas: "#F4F0E7",
    card: "#FFFFFF",
    secondary: "#DDEAE4",
  },
  text: {
    primary: "#183E43",
    secondary: "#64736F",
    inverse: "#FFFFFF",
  },
  border: {
    subtle: "#E3E7E2",
  },
  state: {
    success: "#287A58",
    warning: "#A96818",
    error: "#B54747",
    info: "#326C9A",
  },
};
```

## 4. Typography

### Font family

Use **Plus Jakarta Sans** throughout the application.

- Primary font family: `Plus Jakarta Sans`
- Use the same family for headings, body copy, buttons, labels, and numeric information.
- Avoid mixing in decorative display fonts.
- Bundle the font with the app where practical; do not depend on a remote font request at runtime.

For Expo, load the required font weights using `expo-font` or the current Expo font-loading approach. Include at least:

- Regular: 400
- Medium: 500
- SemiBold: 600
- Bold: 700
- ExtraBold: 800 (optional, for large brand moments only)

Use the actual loaded font-family names consistently in the app theme.

### Type scale

| Role            |  Size |     Weight | Typical use                 |
| --------------- | ----: | ---------: | --------------------------- |
| Display         | 32 px |        700 | Rare hero headline          |
| Screen heading  | 28 px |        700 | Main screen title           |
| Section heading | 20 px |        600 | Section labels              |
| Card heading    | 16 px |        600 | Destination and trip titles |
| Body large      | 16 px |        400 | Main descriptive copy       |
| Body            | 14 px |        400 | Standard content            |
| Label           | 14 px |        600 | Buttons and form labels     |
| Supporting      | 12 px | 400 or 500 | Metadata, timestamps, hints |

### Typography rules

- Use sentence case for headings and labels.
- Keep line lengths comfortable, especially in destination descriptions.
- Use tabular numerals for distances, times, prices, and statistics when supported.
- Avoid using bold weight for entire paragraphs.
- Do not shrink essential text to fit a layout; allow wrapping or redesign the layout.
- Respect system font scaling and accessibility settings.

## 5. Layout, spacing, and shape

Use a consistent spacing scale based on 4-point increments.

| Token      | Value |
| ---------- | ----: |
| `space.1`  |  4 px |
| `space.2`  |  8 px |
| `space.3`  | 12 px |
| `space.4`  | 16 px |
| `space.5`  | 20 px |
| `space.6`  | 24 px |
| `space.8`  | 32 px |
| `space.10` | 40 px |
| `space.12` | 48 px |

### Layout defaults

- Horizontal screen padding: **20 px** on standard phones.
- Section-to-section spacing: **24 px**.
- Card-to-card spacing: **12–16 px**.
- Card internal padding: **16 px**.
- Primary button height: **48–52 px**.
- Minimum touch target: **44 × 44 px**; prefer 48 × 48 px for primary controls.

### Corner radii

| Component                        |                             Radius |
| -------------------------------- | ---------------------------------: |
| Small chips and compact elements |                               8 px |
| Inputs                           |                              12 px |
| Buttons                          |                              14 px |
| Cards and bottom sheets          |                              16 px |
| Large feature cards              |                              20 px |
| App icon                         | Follow platform icon mask guidance |

Use rounded corners consistently, but do not make every element pill-shaped.

### Elevation and borders

- Prefer subtle borders and restrained shadows.
- Avoid heavy drop shadows, glowing effects, and excessive elevation.
- Use surface contrast and spacing to establish hierarchy.
- Use dividers only when they improve grouping or scanning.

## 6. Iconography and imagery

### Icons

- Use a consistent outline icon family, preferably Lucide.
- Use rounded or gently softened shapes where available.
- Keep stroke weights consistent.
- Use filled icons only for selected navigation states or where a filled symbol improves clarity.
- Do not mix emoji, unrelated icon libraries, and custom illustrations as functional icons.

### Destination photography

- Destination imagery should be authentic, high quality, and relevant to the location.
- Use large photos for discovery and destination-detail experiences.
- Use consistent image aspect ratios within the same component type.
- Apply overlays only when required for text legibility.
- Avoid excessive image filters, strong color grading, and decorative frames.
- Provide meaningful alternative text for informative images.

## 7. Navigation model

Use a five-item bottom tab bar:

1. **Home** — overview, upcoming trip, and shortcuts.
2. **Explore** — destination discovery and saved places.
3. **Map** — map view and route overview.
4. **My Trips** — trip list and itinerary management.
5. **Profile** — account, preferences, and offline downloads/settings as appropriate.

### Navigation rules

- Keep labels visible beneath tab icons.
- Use Coastal Teal for the active tab.
- Use a muted neutral for inactive tabs.
- Maintain clear selected-state feedback.
- Respect safe areas and platform navigation conventions.
- Do not hide core trip-planning actions behind the Profile tab.

## 8. Screen-level design guidance

### Home

Purpose: help users decide where to go and quickly resume planning.

Recommended content order:

1. Friendly greeting: **“Asa ta, bay?”**
2. Destination search field.
3. Upcoming or active trip card, when one exists.
4. Explore destinations or curated categories.
5. Recently saved destinations.
6. Clear create-trip action.

Keep the first screen useful and scannable. Avoid filling it with too many promotional banners or unrelated statistics.

### Explore

Purpose: discover places and save destinations.

Include:

- Search field.
- Category filters such as Beaches, Mountains, Food, Nature, and Cities.
- Photo-led destination cards.
- Save/unsave action.
- A clear map/list view switch.
- Useful destination metadata such as location and category.

Filters should be easy to clear, and search results should have loading, empty, and error states.

### Destination details

Purpose: help users decide whether a destination belongs in their trip.

Prioritize:

- Large destination image.
- Destination name and location.
- Short overview.
- Useful visit information when available.
- Save destination action.
- Add to trip action.
- Map/location preview.

Do not fabricate ratings, opening hours, prices, or travel information. Show unavailable data as unavailable rather than guessing.

### My Trips

Purpose: give users a clear overview of planned and completed trips.

Use readable trip cards with:

- Trip name.
- Date range.
- Destination or destination count.
- Thumbnail or cover image.
- Sync/offline status when relevant.

Separate upcoming, ongoing, and completed trips without making the screen feel like an administrative dashboard.

### Trip details and day planner

Purpose: make itinerary planning predictable and flexible.

Use a day-based structure:

- Day tabs or a compact day selector.
- A chronological itinerary timeline.
- Destination cards with stop order.
- Travel time or distance between stops when available.
- Add destination action.
- Manual reorder controls.
- Automatic route optimization as an explicit action.

Users must remain in control of their itinerary. Never silently replace their stop order after optimization. Preview proposed changes and ask for confirmation before applying them.

Show clear empty states for days without stops. Make drag-and-drop reordering accessible through alternative move controls.

### Map

Purpose: show the spatial relationship between destinations and routes.

Use a clean Mapbox map with:

- Teal route lines.
- Orange destination markers.
- Numbered stops for itinerary order.
- A collapsible or expandable bottom sheet.
- A route summary when route data is available.
- Clear controls for supported travel modes.

Map readability takes priority over brand decoration. Do not cover important map areas with oversized controls or persistent cards. Provide a list alternative for users who cannot comfortably interact with the map.

### Offline downloads

Make offline availability understandable and explicit.

Show separate download status for:

- Trip and itinerary data.
- Destination details.
- Map region.
- Images or other media, if supported.

Do not imply that downloaded maps guarantee offline route recalculation or live turn-by-turn navigation. Clearly distinguish viewing saved map data from features that require connectivity.

## 9. Components and interaction patterns

Build reusable components rather than styling each screen independently.

Recommended shared components:

- `AppHeader`
- `BottomTabBar`
- `SearchField`
- `PrimaryButton`
- `SecondaryButton`
- `IconButton`
- `DestinationCard`
- `TripCard`
- `ItineraryStopCard`
- `DaySelector`
- `CategoryChip`
- `MapMarker`
- `BottomSheet`
- `EmptyState`
- `LoadingSkeleton`
- `OfflineStatus`
- `ErrorState`
- `ConfirmationDialog`

### Buttons

- Primary: Coastal Teal background with white text.
- Secondary: Seafoam or white surface with Deep Forest text and a subtle border.
- Tertiary: text or icon action for low-emphasis tasks.
- Destructive: use the error color and require confirmation for irreversible actions.

Every button must have clear pressed, disabled, and loading states. Avoid multiple competing primary buttons in one visual region.

### Cards

- Use White surfaces on the Sand canvas.
- Use 16 px internal padding as the default.
- Keep card hierarchy consistent: title, supporting details, then actions.
- Avoid nesting multiple cards inside one another unless there is a strong information-architecture reason.

### Inputs

- Use a clear label or accessible hint.
- Provide visible focus, error, disabled, and filled states.
- Do not rely on placeholder text as the only label.
- Keep input heights comfortable and touch targets accessible.

### Feedback

- Use concise, actionable messages.
- Prefer inline validation for form errors.
- Use toast/snackbar feedback for brief confirmations.
- Use confirmation dialogs for destructive or itinerary-changing actions.
- Include loading, empty, offline, and error states for data-driven screens.

## 10. Cebuano brand voice and microcopy

Use Cebuano as a subtle brand signature. Keep core functional language in English initially so the app remains understandable to a wider audience.

Suggested phrases:

| Context            | Copy                |
| ------------------ | ------------------- |
| Home greeting      | Asa ta, bay?        |
| Create a trip      | Tara, laag ta!      |
| Start a trip       | Larga na!           |
| Empty saved places | Wala pa kay gi-save |
| Offline state      | Offline sa ta       |
| Completed trip     | Laag well done!     |

Use Cebuano phrases naturally and consistently. Do not force a Cebuano phrase into every button or system message. Avoid slang that may be confusing outside its intended audience.

The overall voice should be friendly, concise, and helpful—not overly playful when communicating errors, safety information, permissions, or important travel details.

## 11. Motion and animation

- Use short, purposeful transitions.
- Prefer subtle feedback for button presses, tab changes, card expansion, and bottom-sheet movement.
- Avoid continuous decorative animations.
- Respect the operating system's reduced-motion preference.
- Do not use animation as the only way to communicate a state change.

## 12. Accessibility and usability

- Maintain readable contrast and support dynamic text sizing.
- Provide accessible labels for icon-only controls.
- Ensure touch targets are at least 44 × 44 px.
- Do not rely on color alone to communicate route status, selection, errors, or download state.
- Provide list-based alternatives to map-only interactions.
- Ensure drag-and-drop actions have accessible alternatives.
- Test layouts with long destination names and different screen sizes.
- Respect safe areas, keyboard behavior, and platform accessibility conventions.

## 13. Dark mode

Prioritize a polished light theme first. When implementing dark mode:

- Define a separate semantic dark palette; do not simply invert the light palette.
- Preserve the brand identity through restrained teal and orange accents.
- Use dark neutral surfaces with sufficient separation between cards and the canvas.
- Re-test text contrast, map overlays, markers, and bottom sheets.
- Keep semantic token names stable so components do not depend on hard-coded theme colors.

## 14. Implementation rules for AI coding agents

When implementing or modifying the app UI:

1. Read this document before creating or changing UI components.
2. Reuse the shared design tokens and components.
3. Do not hard-code one-off colors, spacing values, radii, or font families when a design token exists.
4. Keep business logic and data access out of presentational components.
5. Preserve existing navigation, data contracts, and application architecture unless the task explicitly requires a change.
6. Build reusable, typed components with clear props.
7. Include loading, empty, error, offline, and disabled states where relevant.
8. Make interactive controls accessible and provide feedback for user actions.
9. Do not silently change a user's itinerary or saved destinations.
10. Do not invent destination facts or imply that offline features work beyond their actual capabilities.
11. Check the result on both iOS and Android, including small screens and safe areas.
12. If a requested design conflicts with this guide, explain the trade-off and keep the design system consistent unless the user explicitly approves a change.

## 15. Definition of done for a screen

A screen is ready for review when:

- It uses Plus Jakarta Sans and the approved semantic color tokens.
- Spacing, radii, and component styles follow this guide.
- Primary and secondary actions are visually distinguishable.
- Loading, empty, error, and offline states are handled where applicable.
- Text remains readable at larger system font sizes.
- Touch targets and icon-only controls are accessible.
- It works on both iOS and Android.
- It feels like AhTabay!: friendly, modern, adventurous, and locally grounded without visual clutter.

---

**North star:** AhTabay! should feel like a friend helping you plan your next trip—inviting when discovering places, clear when organizing an itinerary, and dependable when navigating.
