/**
 * Design tokens — colors (SPEC §2).
 * Single source of truth extracted from the reference design.
 */
export const colors = {
  /** Warm off-white pearl background gradient (top-left light). */
  backgroundGradient: ['#F8F0EC', '#F3E4DE', '#FBEFE6'] as const,
  /** Decorative soft blobs on the background. */
  blob: '#FFFFFF',

  /** Near-black plum text. */
  text: '#22120F',
  /** Muted mauve text. */
  textMuted: '#8E7B78',

  /** Deep wine — primary dark / cart container / add button. */
  burgundy: '#6B0F2E',
  burgundyDark: '#4F0A20',
  /** Burgundy gradient. */
  burgundyGradient: ['#7A1233', '#5A0B26'] as const,

  /** Soft pink glass — home product card. */
  cardPink: '#FBE0E6',
  cardPinkHighlight: '#FFF5F7',

  /** Category chips. */
  chipActiveBg: '#FBE4EA',
  chipActiveBorder: '#F3CFD8',
  /** Inactive chip — faint white pill / circle. */
  chipInactiveBg: 'rgba(255,255,255,0.55)',
  /** Inactive icon-chip glyph (popsicle / candy). */
  chipIconInactive: '#C15B7E',

  /** Cream — price pill on detail, badges, inner circles. */
  cream: '#FFE3B3',
  creamDeep: '#FFD9A0',

  /** Cart summary card gradient. */
  summaryGradient: ['#FDE0DC', '#FCD2CE'] as const,

  white: '#FFFFFF',

  /** Translucent helpers. */
  white70: 'rgba(255,255,255,0.7)',
  white60: 'rgba(255,255,255,0.6)',
  white12: 'rgba(255,255,255,0.12)',
  onDarkMuted: 'rgba(255,255,255,0.55)',
  onDarkFaint: 'rgba(255,255,255,0.6)',
  dividerDark: 'rgba(34,18,15,0.12)',

  /** Glass card border / shadow. */
  glassBorder: 'rgba(255,255,255,0.7)',
  glassShadow: '#B76E79',

  /** Avatar circle backdrop. */
  avatarBg: '#E8E4EC',
} as const;

export type ColorToken = keyof typeof colors;
