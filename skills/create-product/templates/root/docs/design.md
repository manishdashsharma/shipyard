# __NAME__ — Design language

One look across every app: calm surfaces on a grey ground, one accent used for the thing that matters, near-black ink, Solar icons, soft springy motion. Everything a user touches answers.

## Brand

FILL: the accent colour and why, the wash tint, fonts if not Inter, logo rules.

## Colour

| Token | Use |
|---|---|
| `ground` | Page background, light grey |
| `surface` | White cards and bars |
| `field` | Inputs, secondary buttons, icon wells |
| `ink` / `muted` | Primary and secondary text |
| `accent`, `accent-top`, `accent-soft` | Primary action, its gradient top, selected states |
| `wash` | Soft tint behind the top of a screen, fading into `ground` |
| `danger`, `danger-soft` | Destructive actions and errors |

Tokens live in `client/src/index.css` (`@theme`), `app/src/theme/palette.json` and `marketing/app/globals.css`. Change them together. The shadow colour of the primary button is derived from the accent (`--shadow-primary`, `theme/elevation.js`). Text needs 4.5:1 contrast on its background.

## Shape and depth

- Capsules for controls. Cards 22px, sheets 28px, thumbnails 14px.
- Rows join inside one card with hairlines. No card inside a card, no chevrons on rows.
- Soft neutral shadows on floating things only. No coloured glows, no glass.
- Navigation is one floating white capsule bar. The active tab is a filled accent icon.

## Type

Hierarchy by weight and size, not colour. Tight tracking on large text. Numbers use tabular figures. Copy is short: a title names the thing, a subtitle is one line.

## Icons

Solar only: Linear at rest, Bold when active or on. 24 in bars, 20 in rows, 14–16 beside small text. Never mix in another set.

## Motion

| Moment | What happens |
|---|---|
| Press | Shrinks to 0.97 (0.84–0.9 for small icon buttons) on a stiff spring, light haptic on mobile |
| A number the user just changed | Digits roll |
| Error | The thing that is wrong shakes once for about 270 ms, error haptic on mobile |
| List arrives | First 8 rows rise 6px, 32 ms apart, once |
| Loading | Skeleton shaped like the content |
| Tab or screen change | Short fade or the platform's own push |

- Animate `transform` and `opacity`. Never animate layout on long lists.
- Durations and springs come from the tokens, not from components.
- Reduce Motion removes movement and keeps the state change.

## Every screen

Loading, error with a retry, and empty states. Touch targets of 44 or more. A label on every icon-only control.
