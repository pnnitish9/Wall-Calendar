/**
 * Seasonal UI Themes
 * Based on the current month index.
 */
export const THEMES = {
  winter: {
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
    primary: "blue-600",
    secondary: "blue-500",
    accent: "bg-blue-50/70",
    text: "text-blue-700",
    bg: "bg-blue-600",
    fill: "fill-blue-600",
    border: "border-blue-600"
  },
  spring: {
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
    primary: "emerald-600",
    secondary: "emerald-500",
    accent: "bg-emerald-50/70",
    text: "text-emerald-700",
    bg: "bg-emerald-600",
    fill: "fill-emerald-600",
    border: "border-emerald-600"
  },
  summer: {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    primary: "orange-600",
    secondary: "orange-500",
    accent: "bg-orange-50/70",
    text: "text-orange-700",
    bg: "bg-orange-600",
    fill: "fill-orange-600",
    border: "border-orange-600"
  },
  autumn: {
    image: "https://images.unsplash.com/photo-1506102383123-c8ef1e872756?auto=format&fit=crop&q=80&w=1200",
    primary: "rose-700",
    secondary: "rose-600",
    accent: "bg-rose-50/70",
    text: "text-rose-700",
    bg: "bg-rose-700",
    fill: "fill-rose-700",
    border: "border-rose-700"
  }
};

/**
 * User-Selectable Marker Colors
 * Used for highlighting date ranges.
 */
export const RANGE_COLORS = [
  { name: 'Blue', bg: 'bg-blue-600', accent: 'bg-blue-50/70', text: 'text-blue-700' },
  { name: 'Emerald', bg: 'bg-emerald-600', accent: 'bg-emerald-50/70', text: 'text-emerald-700' },
  { name: 'Rose', bg: 'bg-rose-600', accent: 'bg-rose-50/70', text: 'text-rose-700' },
  { name: 'Amber', bg: 'bg-amber-500', accent: 'bg-amber-50/70', text: 'text-amber-700' },
  { name: 'Indigo', bg: 'bg-indigo-600', accent: 'bg-indigo-50/70', text: 'text-indigo-700' },
  { name: 'Slate', bg: 'bg-slate-700', accent: 'bg-slate-100/70', text: 'text-slate-800' },
];