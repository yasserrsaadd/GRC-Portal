# 🎨 Quick Color Reference Card

## Most Common Replacements

| Before            | After                  | Usage                  |
| ----------------- | ---------------------- | ---------------------- |
| `bg-white`        | `bg-bg-1` or `bg-bg-2` | Lightest backgrounds   |
| `bg-gray-50`      | `bg-bg-3`              | Default cards/surfaces |
| `bg-gray-100`     | `bg-bg-4`              | Hover states           |
| `bg-gray-200`     | `bg-bg-5`              | Active/pressed states  |
| `text-black`      | `text-text`            | Primary text           |
| `text-gray-600`   | `text-text-muted`      | Secondary text         |
| `text-gray-400`   | `text-text-subtle`     | Tertiary/disabled text |
| `border-gray-300` | `border-border`        | Default borders        |
| `border-gray-200` | `border-border-muted`  | Subtle dividers        |
| `text-[#1C889C]`  | `text-primary`         | Brand color            |
| `bg-[#1C889C]`    | `bg-primary`           | Brand background       |
| `text-red-600`    | `text-danger`          | Error text             |
| `bg-red-50`       | `bg-danger-muted/20`   | Error background       |
| `text-green-600`  | `text-success`         | Success text           |
| `text-yellow-600` | `text-warning`         | Warning text           |
| `text-blue-600`   | `text-info`            | Info text              |

## Interactive Button States

```tsx
// Primary Button
className="bg-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-primary-muted"

// Danger Button  
className="bg-danger hover:bg-danger-hover active:bg-danger-active"

// Success Button
className="bg-success hover:bg-success-hover active:bg-success-active"

// Secondary/Ghost Button
className="bg-bg-3 hover:bg-bg-4 active:bg-bg-5"
```

## Alert Patterns

```tsx
// Error
<div className="bg-danger-muted/20 border border-danger text-danger">

// Warning
<div className="bg-warning-muted/20 border border-warning text-warning">

// Success  
<div className="bg-success-muted/20 border border-success text-success">

// Info
<div className="bg-info-muted/20 border border-info text-info">
```

## Focus & Interactive States

```tsx
// Input Focus
className="focus:border-primary focus:ring-2 focus:ring-focus-ring"

// Hover Overlay
className="hover:bg-hover-overlay"

// Selection
// Automatically styled via ::selection in theme.css
```

## Background Layers (Z-axis)

```
--bg-1  ← Topmost (modals, popovers)
--bg-2  ← Page background
--bg-3  ← Default surface (cards)
--bg-4  ← Hover state
--bg-5  ← Active/pressed state
```

## Dark Mode Strategy

❌ **Don't do this:**
```tsx
<div className="bg-white dark:bg-gray-900">
```

✅ **Do this instead:**
```tsx
<div className="bg-bg-2">
```

The color automatically adapts!

---

**Pro Tip:** Use semantic tokens (`primary`, `danger`, `success`) instead of color names (`red`, `green`) for better maintainability!
