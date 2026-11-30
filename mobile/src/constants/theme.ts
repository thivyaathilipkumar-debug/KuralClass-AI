
export const COLORS = {
  primary: '#0D9488',
  primaryDark: '#0F766E',
  navy: '#123047',
  background: '#F4F8FA',
  white: '#FFFFFF',
  text: '#1E293B',
  secondaryText: '#64748B',
  border: '#E2E8F0',
  success: '#16A34A',
  error: '#DC2626',
};

export const Colors = {
  light: {
    text: '#1E293B',
    background: '#F4F8FA',
    tint: '#0D9488',
    icon: '#64748B',
    tabIconDefault: '#64748B',
    tabIconSelected: '#0D9488',
    textSecondary: '#64748B',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E0F2F1',
  },
  dark: {
    text: '#F4F8FA',
    background: '#123047',
    tint: '#14B8A6',
    icon: '#CBD5E1',
    tabIconDefault: '#CBD5E1',
    tabIconSelected: '#14B8A6',
    textSecondary: '#94A3B8',
    backgroundElement: '#1E293B',
    backgroundSelected: '#134E4A',
  },
};

export type ThemeColor = keyof typeof Colors.light;

export const FONT_SIZE = {
  small: 12,
  medium: 14,
  regular: 16,
  large: 20,
  heading: 26,
  title: 32,
};

export const RADIUS = {
  small: 8,
  medium: 14,
  large: 20,
  round: 50,
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 20,
  six: 24,
  seven: 28,
  eight: 32,
};

export const BottomTabInset = 80;
export const MaxContentWidth = 512;

export const Fonts = {
  mono: 'monospace',
};
