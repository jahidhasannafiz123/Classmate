const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg: v('bg'), surface: v('surface'), raised: v('raised'), ink: v('ink'), muted: v('muted'), accent: v('accent'),
      teal: '#21C8B7', success: '#37C98B', warning: '#F5B94C', danger: '#FF6B76' },
    fontFamily: { sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
  } },
};
