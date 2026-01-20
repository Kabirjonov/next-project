export const THEMES = [
  { 
    id: 'light', 
    name: 'Light', 
    color: 'bg-white',
    cssVariables: {
      '--brand-primary': '#3B82F6',
      '--brand-primary-light': '#60A5FA',
      '--brand-primary-dark': '#2563EB',
      '--brand-gradient': 'linear-gradient(to right, #3B82F6, #60A5FA, #2563EB)',
      '--brand-gradient-vertical': 'linear-gradient(to bottom, #60A5FA, #3B82F6)'
    }
  },
  { 
    id: 'dark', 
    name: 'Dark', 
    color: 'bg-[#0F1219]',
    cssVariables: {
      '--brand-primary': '#8B7CFF',
      '--brand-primary-light': '#A699FF',
      '--brand-primary-dark': '#5F8BFF',
      '--brand-gradient': 'linear-gradient(to right, #8B7CFF, #5F8BFF, #3B82F6)',
      '--brand-gradient-vertical': 'linear-gradient(to bottom, #A699FF, #8B7CFF)'
    }
  },

] as const;
