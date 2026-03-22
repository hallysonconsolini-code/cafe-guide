/**
 * Design-system helper utilities.
 *
 * Converts TypeScript token keys into the CSS custom-property names
 * expected by shadcn/ui and Tailwind.
 */

/**
 * Convert a camelCase token key to a CSS custom property name.
 *
 * Examples:
 *   "cardForeground" -> "--card-foreground"
 *   "primary"        -> "--primary"
 *   "chart1"         -> "--chart-1"
 */
export function tokenKeyToCssVar(key: string): string {
  // Insert a hyphen before each uppercase letter or before a digit that
  // follows a non-digit (e.g. "chart1" -> "chart-1").
  const kebab = key
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])(\d)/g, "$1-$2")
    .toLowerCase();

  return `--${kebab}`;
}

/**
 * Convert a sidebar token key to a CSS custom property name.
 *
 * The sidebar keys in `tokens.sidebar` already include the "sidebar" prefix
 * in camelCase (e.g. "sidebarPrimary"), so this is effectively the same
 * transform as `tokenKeyToCssVar` — but provided as a separate export for
 * clarity and future-proofing.
 *
 * If a short key without the "sidebar" prefix is passed (e.g. "primary"),
 * the function prepends "--sidebar-".
 *
 * Examples:
 *   "primary"                 -> "--sidebar-primary"
 *   "sidebarPrimary"          -> "--sidebar-primary"
 *   "sidebarAccentForeground" -> "--sidebar-accent-foreground"
 */
export function sidebarKeyToCssVar(key: string): string {
  if (key.startsWith("sidebar")) {
    return tokenKeyToCssVar(key);
  }

  const kebab = key
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])(\d)/g, "$1-$2")
    .toLowerCase();

  return `--sidebar-${kebab}`;
}
