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
  { 
    id: 'deepBlue', 
    name: 'Deep Blue', 
    color: 'bg-[#0a192f]',
    cssVariables: {
      '--brand-primary': '#0ea5e9',
      '--brand-primary-light': '#38bdf8',
      '--brand-primary-dark': '#0284c7',
      '--brand-gradient': 'linear-gradient(to right, #0ea5e9, #38bdf8, #0284c7)',
      '--brand-gradient-vertical': 'linear-gradient(to bottom, #38bdf8, #0ea5e9)'
    }
  },
  { 
    id: 'purple', 
    name: 'Purple', 
    color: 'bg-[#8b5cf6]',
    cssVariables: {
      '--brand-primary': '#8b5cf6',
      '--brand-primary-light': '#a78bfa',
      '--brand-primary-dark': '#6d28d9',
      '--brand-gradient': 'linear-gradient(to right, #8b5cf6, #a78bfa, #6d28d9)',
      '--brand-gradient-vertical': 'linear-gradient(to bottom, #a78bfa, #8b5cf6)'
    }
  },
  { 
    id: 'oled', 
    name: 'Oled', 
    color: 'bg-black',
    cssVariables: {
      '--brand-primary': '#000000',
      '--brand-primary-light': '#1a1a1a',
      '--brand-primary-dark': '#0a0a0a',
      '--brand-gradient': 'linear-gradient(to right, #000000, #1a1a1a, #0a0a0a)',
      '--brand-gradient-vertical': 'linear-gradient(to bottom, #1a1a1a, #000000)'
    }
  }
] as const;
