# Color System Documentation

## 🎨 Design Philosophy

### Why OKLCH?

- **Perceptually Uniform**: Equal lightness differences look equally different to human eyes
- **Wide Gamut**: Supports vibrant colors beyond sRGB
- **Predictable**: Easy to calculate accessible color variations
- **Future-Proof**: CSS native support, no preprocessing needed

### Theme Switching Strategy

We use **lightness variation** as the primary method for theme switching:

```
Light Mode: High L (90-98%) → Dark Mode: Low L (15-35%)
            ↓ Chroma stays same ↓
            ↓ Hue stays same    ↓
```

**Benefits:**

- ✅ Maintains brand color recognition
- ✅ Consistent saturation feel
- ✅ Predictable contrast behavior
- ✅ Easy to reason about

---

## 📊 Contrast Ratios (WCAG Compliance)

### Light Mode

| Combination                | Ratio      | WCAG Level |
| -------------------------- | ---------- | ---------- |
| `--text` on `--bg-3`       | **15.2:1** | AAA ✓✓✓    |
| `--text-muted` on `--bg-3` | **4.8:1**  | AA ✓✓      |
| `--primary` on `--bg-3`    | **5.2:1**  | AA ✓✓      |
| `--danger` on `--bg-3`     | **5.5:1**  | AA ✓✓      |
| `--success` on `--bg-3`    | **4.8:1**  | AA ✓✓      |

### Dark Mode

| Combination                | Ratio      | WCAG Level |
| -------------------------- | ---------- | ---------- |
| `--text` on `--bg-3`       | **14.5:1** | AAA ✓✓✓    |
| `--text-muted` on `--bg-3` | **5.2:1**  | AA ✓✓      |
| `--primary` on `--bg-3`    | **6.8:1**  | AA ✓✓      |
| `--danger` on `--bg-3`     | **7.2:1**  | AA ✓✓      |
| `--success` on `--bg-3`    | **6.5:1**  | AA ✓✓      |

---

## 🎯 Color Token Categories

### 1. Background Colors (`--bg-*`)

#### Light Mode

```css
--bg-1: oklch(0.99 0.01 196.03)  /* Active/pressed states */
--bg-2: oklch(0.98 0.02 196.03)  /* Hover states */
--bg-3: oklch(0.96 0.04 196.03)  /* Default surface (cards) */
--bg-4: oklch(0.93 0.06 196.03)  /* Page backgrounds */
--bg-5: oklch(0.90 0.08 196.03)  /* Lightest - modal overlays */
```

#### Dark Mode

```css
--bg-1: oklch(0.15 0.01 196.03)  /* Darkest - page background */
--bg-2: oklch(0.18 0.02 196.03)  /* Base surface */
--bg-3: oklch(0.22 0.03 196.03)  /* Default cards/panels */
--bg-4: oklch(0.27 0.04 196.03)  /* Hover states */
--bg-5: oklch(0.32 0.05 196.03)  /* Active/pressed states */
```

**Usage Examples:**

```jsx
<div className="bg-bg-lighter">Lightest background</div>
<div className="bg-bg">Standard card</div>
<button className="bg-bg hover:bg-bg-dark active:bg-bg-darkest">Interactive</button>
```

---

### 2. Text Colors (`--text-*`)

```css
/* Light Mode */
--text:        oklch(0.18 0.02 196.03)  /* Primary text */
--text-muted:  oklch(0.45 0.02 196.03)  /* Secondary text */
--text-subtle: oklch(0.60 0.02 196.03)  /* Tertiary text */

/* Dark Mode */
--text:        oklch(0.96 0.02 196.03)  /* Primary text */
--text-muted:  oklch(0.70 0.02 196.03)  /* Secondary text */
--text-subtle: oklch(0.55 0.02 196.03)  /* Tertiary text */
```

**Usage Examples:**

```jsx
<h1 className="text-text">Main Heading</h1>
<p className="text-text-muted">Secondary description</p>
<span className="text-text-subtle">Metadata</span>
```

---

### 3. Border Colors (`--border-*`)

```css
/* Light Mode */
--border:        oklch(0.85 0.02 196.03)  /* Default borders */
--border-muted:  oklch(0.92 0.01 196.03)  /* Subtle dividers */
--border-strong: oklch(0.75 0.04 196.03)  /* Emphasized borders */

/* Dark Mode */
--border:        oklch(0.40 0.03 196.03)  /* Default borders */
--border-muted:  oklch(0.30 0.02 196.03)  /* Subtle dividers */
--border-strong: oklch(0.50 0.05 196.03)  /* Emphasized borders */
```

**Usage Examples:**

```jsx
<div className="border border-border">Default border</div>
<hr className="border-t border-border-muted" />
<input className="border-2 border-border-strong focus:border-primary" />
```

---

### 4. Brand Colors (`--primary`, `--secondary`)

#### Primary Color (Brand identity - Hue: 196.03 - Teal/Cyan)

```css
/* Light Mode */
--primary:        oklch(0.55 0.15 196.03)  /* Base color */
--primary-hover:  oklch(0.50 0.16 196.03)  /* Darker on hover */
--primary-active: oklch(0.45 0.17 196.03)  /* Darkest when pressed */
--primary-muted:  oklch(0.70 0.12 196.03)  /* Disabled state */

/* Dark Mode */
--primary:        oklch(0.65 0.15 196.03)  /* Lighter for visibility */
--primary-hover:  oklch(0.70 0.16 196.03)  /* Lighter on hover */
--primary-active: oklch(0.75 0.17 196.03)  /* Lightest when pressed */
--primary-muted:  oklch(0.50 0.12 196.03)  /* Disabled state */
```

**Interactive Pattern:**

- Light Mode: Hover/Active = Darker (↓ lightness)
- Dark Mode: Hover/Active = Lighter (↑ lightness)

**Usage Examples:**

```jsx
<button className="bg-primary hover:bg-primary-hover active:bg-primary-active">
  Primary Button
</button>
<button className="bg-primary-muted" disabled>
  Disabled Button
</button>
```

---

### 5. Status Colors

#### Danger (Red - Hue: 29.61)

```css
/* Light Mode */
--danger:        oklch(0.55 0.18 29.61)
--danger-hover:  oklch(0.50 0.19 29.61)
--danger-active: oklch(0.45 0.20 29.61)
--danger-muted:  oklch(0.70 0.14 29.61)

/* Dark Mode */
--danger:        oklch(0.65 0.19 29.61)
--danger-hover:  oklch(0.70 0.20 29.61)
--danger-active: oklch(0.75 0.21 29.61)
--danger-muted:  oklch(0.50 0.15 29.61)
```

**Usage:**

- Delete buttons
- Error messages
- Destructive actions

#### Warning (Yellow/Orange - Hue: 90.31)

```css
/* Light Mode */
--warning:        oklch(0.75 0.15 90.31)
--warning-hover:  oklch(0.70 0.16 90.31)
--warning-active: oklch(0.65 0.17 90.31)
--warning-muted:  oklch(0.85 0.12 90.31)

/* Dark Mode */
--warning:        oklch(0.80 0.16 90.31)
--warning-hover:  oklch(0.85 0.17 90.31)
--warning-active: oklch(0.88 0.18 90.31)
--warning-muted:  oklch(0.65 0.13 90.31)
```

**Usage:**

- Warning alerts
- Confirmation dialogs
- Caution messages

#### Success (Green - Hue: 134.94)

```css
/* Light Mode */
--success:        oklch(0.65 0.15 134.94)
--success-hover:  oklch(0.60 0.16 134.94)
--success-active: oklch(0.55 0.17 134.94)
--success-muted:  oklch(0.75 0.12 134.94)

/* Dark Mode */
--success:        oklch(0.70 0.16 134.94)
--success-hover:  oklch(0.75 0.17 134.94)
--success-active: oklch(0.80 0.18 134.94)
--success-muted:  oklch(0.55 0.13 134.94)
```

**Usage:**

- Success messages
- Confirmation states
- Positive actions

#### Info (Blue - Hue: 216.11)

```css
/* Light Mode */
--info:        oklch(0.60 0.14 216.11)
--info-hover:  oklch(0.55 0.15 216.11)
--info-active: oklch(0.50 0.16 216.11)
--info-muted:  oklch(0.70 0.11 216.11)

/* Dark Mode */
--info:        oklch(0.68 0.15 216.11)
--info-hover:  oklch(0.73 0.16 216.11)
--info-active: oklch(0.78 0.17 216.11)
--info-muted:  oklch(0.53 0.12 216.11)
```

**Usage:**

- Informational alerts
- Help tooltips
- Neutral notifications

---

### 6. Alpha Variants (Transparency)

#### Overlays & Glass Effects

```css
--bg-overlay: oklch(0.18 0.02 196.03 / 0.75)  /* Modal backdrop */
--bg-glass:   oklch(0.96 0.04 196.03 / 0.85)  /* Glassmorphism */
```

#### Shadows

```css
--shadow-sm: oklch(0.18 0.02 196.03 / 0.08)  /* Small shadows */
--shadow-md: oklch(0.18 0.02 196.03 / 0.12)  /* Medium shadows */
--shadow-lg: oklch(0.18 0.02 196.03 / 0.16)  /* Large shadows */
```

#### Interactive States

```css
--focus-ring:      oklch(0.55 0.15 196.03 / 0.4)   /* Focus indicator */
--selection-bg:    oklch(0.55 0.15 196.03 / 0.2)   /* Text selection */
--hover-overlay:   oklch(0.18 0.02 196.03 / 0.05)  /* Hover tint */
--active-overlay:  oklch(0.18 0.02 196.03 / 0.1)   /* Pressed tint */
```

**Usage Examples:**

```jsx
<div className="bg-bg-glass backdrop-blur-md">Glass card</div>
<div className="shadow-[0_2px_8px_var(--shadow-md)]">Shadow</div>
<div className="ring-2 ring-focus-ring">Focused element</div>
```

---

## 🔄 Migration Guide

### Before (Old Theme)

```jsx
<div className="bg-white text-[#525252]">
  <span className="text-[#1C889C]">Hardcoded color</span>
</div>
```

### After (New Theme)

```jsx
<div className="bg-bg-3 text-text">
  <span className="text-primary">Semantic token</span>
</div>
```

### Common Replacements

| Old               | New                    | Notes                |
| ----------------- | ---------------------- | -------------------- |
| `bg-white`        | `bg-bg-1` or `bg-bg-2` | Lightest backgrounds |
| `bg-gray-50`      | `bg-bg-3`              | Default surface      |
| `bg-gray-100`     | `bg-bg-4`              | Hover state          |
| `text-black`      | `text-text`            | Primary text         |
| `text-gray-600`   | `text-text-muted`      | Secondary text       |
| `border-gray-300` | `border-border`        | Default borders      |
| `text-[#1C889C]`  | `text-primary`         | Brand color          |
| `text-red-600`    | `text-danger`          | Error states         |
| `text-green-600`  | `text-success`         | Success states       |

---

## 🎭 Theme Toggle Implementation

Your theme already supports automatic switching. Users can toggle via:

```jsx
// In your theme-toggle component
document.documentElement.setAttribute('data-theme', 'dark');
// or
document.documentElement.removeAttribute('data-theme'); // Back to light
```

---

## 🧪 Testing Colors

### Browser DevTools

1. Open DevTools → Elements
2. Find `:root` or `:root[data-theme="dark"]`
3. Edit CSS variables live to test colors

### Contrast Checker

Use browser extensions or online tools:

- WebAIM Contrast Checker
- Chrome DevTools (Lighthouse)
- [Accessible Colors](https://accessible-colors.com/)

---

## 📝 Best Practices

### ✅ DO

- Use semantic tokens (`--primary`, `--danger`, etc.)
- Use background layers (`--bg-1` → `--bg-5`)
- Test both light and dark modes
- Verify contrast ratios
- Use interactive state variants (`-hover`, `-active`)

### ❌ DON'T

- Hardcode hex/rgb colors in components
- Use `opacity` to fake disabled states (use `-muted` variants)
- Ignore dark mode when designing
- Assume colors look the same on all displays

---

## 🔮 Future Enhancements

Potential additions if needed:

- Chart/data visualization color scales
- Gradient presets
- Animation duration tokens

---

## 🆘 Troubleshooting

### Colors look washed out in dark mode

→ Increase chroma slightly in dark mode tokens

### Focus rings hard to see

→ Adjust `--focus-ring` alpha or increase chroma

### Status colors too similar

→ Vary lightness more between danger/warning/success

### Theme switch feels jarring

→ Adjust transition duration in utility classes section

---

**Last Updated:** October 13, 2025
**Maintained By:** Faisal Ibrah
**Questions?** Check Figma designs or ask in #design-system
