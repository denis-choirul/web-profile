# Color Themes

Palette options for the site. Each option lists the **structural tokens** for both
light and dark. To switch a theme, copy its values into `app/globals.css`
(`:root` = light, `.dark` = dark). The accent palette (purple/teal/orange/blue/
pink/green/yellow used on project cards) stays shared across themes unless a
theme notes otherwise.

> **How to apply:** replace the 7 light tokens in `:root` and the 7 dark tokens
> in `.dark`, then update the `.bg-mesh` / `.dark .bg-mesh` glow colors to match.
> Nothing else in the codebase needs to change, the tokens drive everything.

Token meaning:

| Token | Used for |
|---|---|
| `--bg` | page background |
| `--bg-soft` | slightly raised background |
| `--ink` | headings, brand, buttons, active states (the "strong" color) |
| `--ink-soft` | hover/secondary strong color, links |
| `--text` | body text |
| `--text-muted` | captions, meta |
| `--card` | card / raised surfaces |

---

## Option 0 — Pine & Cream  *(current / baseline — revert here)*

Warm, organic, designerly. Green brand on cream. This is what's live now.

**Light**
| token | hex |
|---|---|
| bg | `#e9e4d8` |
| bg-soft | `#efebe1` |
| ink | `#163f2c` |
| ink-soft | `#2c5e47` |
| text | `#3a3833` |
| text-muted | `#837e72` |
| card | `#f5f1e9` |

**Dark**
| token | hex |
|---|---|
| bg | `#15251b` |
| bg-soft | `#1b2f23` |
| ink | `#85d4a7` |
| ink-soft | `#6cc492` |
| text | `#c8d2c6` |
| text-muted | `#8b968a` |
| card | `#1e3328` |

Mesh glow: green.

---

## Option 1 — Rosé Pine  *(recommended)*

Muted rose + iris on a soft base. Keeps the warm, premium feel of the current
theme but more distinctive; the dark mode is especially nice. Inspired by
[rosepinetheme.com](https://rosepinetheme.com).

**Light (Dawn)**
| token | hex |
|---|---|
| bg | `#faf4ed` |
| bg-soft | `#fffaf3` |
| ink | `#575279` |
| ink-soft | `#907aa9` |
| text | `#575279` |
| text-muted | `#797593` |
| card | `#fffaf3` |

**Dark**
| token | hex |
|---|---|
| bg | `#191724` |
| bg-soft | `#1f1d2e` |
| ink | `#ebbcba` |
| ink-soft | `#f2c1c0` |
| text | `#e0def4` |
| text-muted | `#908caa` |
| card | `#26233a` |

Accent tune (optional): rose `#ebbcba`, iris `#c4a7e7`, pine `#31748f`, gold `#f6c177`, foam `#9ccfd8`.
Mesh glow: rose/iris.

---

## Option 2 — Nord (Arctic Slate)

Cool, calm, professional. Slate + frost blues. Reads very "engineering".
Inspired by [nordtheme.com](https://www.nordtheme.com).

**Light (Snow Storm)**
| token | hex |
|---|---|
| bg | `#eceff4` |
| bg-soft | `#f5f7fa` |
| ink | `#2e3440` |
| ink-soft | `#5e81ac` |
| text | `#3b4252` |
| text-muted | `#7b8694` |
| card | `#ffffff` |

**Dark (Polar Night)**
| token | hex |
|---|---|
| bg | `#2e3440` |
| bg-soft | `#353c4a` |
| ink | `#88c0d0` |
| ink-soft | `#8fbcbb` |
| text | `#e5e9f0` |
| text-muted | `#9aa5b8` |
| card | `#3b4252` |

Accent tune (optional): frost `#81a1c1`, cyan `#88c0d0`, aurora green `#a3be8c`, yellow `#ebcb8b`, red `#bf616a`, purple `#b48ead`.
Mesh glow: cool blue.

---

## Option 3 — Gruvbox (Warm Retro)

Cozy, retro, lots of hacker cred. Warm sand base, lime/amber pop in dark.
Inspired by [github.com/morhetz/gruvbox](https://github.com/morhetz/gruvbox).

**Light**
| token | hex |
|---|---|
| bg | `#fbf1c7` |
| bg-soft | `#f9f5d7` |
| ink | `#427b58` |
| ink-soft | `#b57614` |
| text | `#3c3836` |
| text-muted | `#7c6f64` |
| card | `#f2e5bc` |

**Dark**
| token | hex |
|---|---|
| bg | `#282828` |
| bg-soft | `#32302f` |
| ink | `#b8bb26` |
| ink-soft | `#98971a` |
| text | `#ebdbb2` |
| text-muted | `#a89984` |
| card | `#3c3836` |

Accent tune (optional): red `#cc241d`, orange `#d65d0e`, yellow `#d79921`, green `#98971a`, aqua `#689d6a`, blue `#458588`.
Mesh glow: warm amber.

---

## Option 4 — Geist Mono (Vercel-style minimal)

Ultra-clean black & white with a single electric accent. Very modern SaaS / dev.
Inspired by [vercel.com/geist](https://vercel.com/geist/colors).

**Light**
| token | hex |
|---|---|
| bg | `#fafafa` |
| bg-soft | `#ffffff` |
| ink | `#0a0a0a` |
| ink-soft | `#404040` |
| text | `#404040` |
| text-muted | `#737373` |
| card | `#f4f4f5` |

**Dark**
| token | hex |
|---|---|
| bg | `#0a0a0a` |
| bg-soft | `#161616` |
| ink | `#fafafa` |
| ink-soft | `#ededed` |
| text | `#a3a3a3` |
| text-muted | `#6f6f6f` |
| card | `#161616` |

Single accent (replaces the multi-accent feel): electric blue `#0070f3` (light) / `#3b82f6` (dark).
Project-card accents become muted/monochrome tints. Mesh glow: subtle gray or a faint blue.

---

## Notes

- The active text-color rules (`text-ink`, `text-text`, etc.) and the
  `bg-ink text-bg` buttons automatically invert correctly as long as `ink`
  contrasts with `bg` in each mode, which all options above satisfy.
- We can also build a **runtime theme picker** (beyond just light/dark) that
  lets visitors switch between several of these. More work, but doable. Say the
  word.
- To revert at any point: copy **Option 0** values back in.
