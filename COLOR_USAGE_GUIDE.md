# Quick Color Reference

## 🎨 Use This, Not That

### For shadcn/ui Components

| ❌ Old (Don't Use) | ✅ New (Use This) | Purpose |
|-------------------|------------------|---------|
| `bg-bg-2` | `bg-background` | Page background |
| `text-text` | `text-foreground` | Main text |
| `bg-bg-3` | `bg-card` | Card backgrounds |
| `border-border` | `border-border` | Default borders |
| `bg-primary` | `bg-primary` | Primary actions (works for both!) |
| N/A | `text-primary-foreground` | Text on primary buttons |
| `bg-bg-4` | `bg-muted` | Muted backgrounds |
| N/A | `bg-destructive` | Delete/error buttons |

### When to Use Custom Classes

| Use Case | Class to Use | Why |
|----------|--------------|-----|
| Multi-level backgrounds | `bg-bg-1` to `bg-bg-5` | More granular control |
| Text hierarchy | `text-text-muted`, `text-text-subtle` | Better semantic naming |
| Border variations | `border-border-strong`, `border-border-muted` | More options |
| Custom brand colors | `bg-primary-main`, `hover:bg-primary-hover` | Your specific brand needs |
| Status messages | `text-danger`, `text-success`, `text-warning` | Custom status colors |

---

## 🚦 Status Colors

### Light Mode
```tsx
// Danger/Error (Red)
<div className="bg-destructive text-destructive-foreground">Error</div>
<div className="text-danger">Custom error text</div>

// Warning (Orange/Yellow)
<div className="text-warning bg-warning/10">Warning message</div>

// Success (Green)
<div className="text-success bg-success/10">Success message</div>

// Info (Blue)
<div className="text-info bg-info/10">Info message</div>
```

---

## 🎯 Common Patterns

### Button Styles
```tsx
// Primary Button (shadcn/ui)
<Button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Submit
</Button>

// Primary Button (Custom)
<button className="bg-primary-main hover:bg-primary-hover active:bg-primary-active text-white">
  Submit
</button>

// Destructive Button
<Button variant="destructive" className="bg-destructive text-destructive-foreground">
  Delete
</Button>

// Secondary Button
<Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
  Cancel
</Button>
```

### Card Styles
```tsx
// Standard Card
<Card className="bg-card text-card-foreground border-border">
  <CardContent>Content</CardContent>
</Card>

// Muted Card
<Card className="bg-muted">
  <CardContent className="text-muted-foreground">Subtle content</CardContent>
</Card>

// Custom Layered Card
<div className="bg-bg-1 border border-border-main rounded-lg p-4">
  <div className="bg-bg-2 rounded p-3">
    <div className="bg-bg-3 rounded p-2">
      Nested content
    </div>
  </div>
</div>
```

### Input Styles
```tsx
// Standard Input
<Input className="bg-background border-input focus:ring-ring" />

// Muted Input
<Input className="bg-muted border-border" />

// Error Input
<Input className="border-destructive focus:ring-destructive" />
```

### Text Hierarchy
```tsx
// Primary text
<h1 className="text-foreground">Main Heading</h1>

// Secondary text
<p className="text-muted-foreground">Supporting text</p>

// Custom text hierarchy
<h2 className="text-text">Custom heading</h2>
<p className="text-text-muted">Custom secondary</p>
<span className="text-text-subtle">Custom tertiary</span>
```

---

## 🌓 Dark Mode Classes

Both systems automatically adjust for dark mode using `data-theme="dark"`:

```tsx
// Automatically adapts to dark mode
<div className="bg-background text-foreground">
  Content that changes with theme
</div>

// Custom classes also adapt
<div className="bg-bg-1 text-text border-border-main">
  Custom content that changes with theme
</div>
```

---

## 📊 Chart Colors

```tsx
// Using chart colors in recharts/other libraries
const chartConfig = {
  environmental: {
    color: "hsl(var(--chart-1))", // Green
  },
  social: {
    color: "hsl(var(--chart-2))", // Blue
  },
  governance: {
    color: "hsl(var(--chart-3))", // Orange
  },
  critical: {
    color: "hsl(var(--chart-4))", // Red
  },
};

// In Tailwind classes
<div className="bg-chart-1">Chart element</div>
```

---

## 🎭 Interactive States

```tsx
// Focus ring
<button className="focus:ring-2 focus:ring-ring focus:ring-offset-2">
  Button with focus ring
</button>

// Hover overlay
<div className="relative hover:after:absolute hover:after:inset-0 hover:after:bg-hover-overlay">
  Hover effect
</div>

// Selection color (automatic)
<p>Text with custom selection color when highlighted</p>
```

---

## 💡 Pro Tips

### 1. Opacity Modifiers Work!
```tsx
<div className="bg-primary/10">10% opacity primary</div>
<div className="bg-primary/50">50% opacity primary</div>
<div className="bg-primary/90">90% opacity primary</div>
```

### 2. Use CSS Variables Directly
```tsx
// In inline styles or custom CSS
<div style={{ backgroundColor: "hsl(var(--primary))" }}>
  Custom styled element
</div>
```

### 3. Combine with Tailwind Utilities
```tsx
<div className="bg-card border border-border rounded-lg shadow-md p-4">
  Card with multiple utilities
</div>
```

### 4. Dark Mode Testing
```tsx
// Force dark mode for testing
<div data-theme="dark">
  <YourComponent />
</div>
```

---

## 🔍 Debugging Colors

If colors look wrong:

1. **Check the CSS variable format:**
   ```css
   /* ✅ Correct */
   --primary: 181 48% 41%;
   
   /* ❌ Wrong */
   --primary: hsl(181, 48%, 41%);
   ```

2. **Use browser DevTools:**
   - Inspect element
   - Check computed styles
   - Verify CSS variable values

3. **Test both themes:**
   - Toggle dark mode
   - Check if colors update

4. **Clear cache:**
   - Hard refresh (Ctrl+Shift+R)
   - Clear browser cache

---

## 🎨 Color Picker Tools

To find matching colors for your brand:

- **HSL Color Picker:** https://hslpicker.com/
- **Coolors:** https://coolors.co/
- **Adobe Color:** https://color.adobe.com/

Remember: Use HSL format without the `hsl()` wrapper!
