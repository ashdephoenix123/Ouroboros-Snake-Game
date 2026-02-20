export const COLORS = {
  background: '#0a0a0a', // Deep black/gray for OLED screens
  surface: '#1a1a1a', // Slightly lighter for cards/surfaces
  primary: '#00ff9d', // Neon Green (Snake head/accents)
  secondary: '#bd00ff', // Neon Purple (Special items/UI)
  text: '#ffffff',
  textDim: '#888888',
  grid: '#2a2a2a', // Subtle grid lines
  snakeBody: '#00cc7a', // Slightly darker green for body
  food: '#ff0055', // Neon Pink/Red for food
  wall: '#333333', // Dark walls
  
  // Gradients (represented as array of colors)
  bgGradient: ['#0a0a0a', '#111111'],
  snakeGradient: ['#00ff9d', '#00cc7a'],
  foodGradient: ['#ff0055', '#ff00aa'],
};

export const SPACING = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const FONTS = {
  regular: 'Orbitron_400Regular',
  bold: 'Orbitron_700Bold',
  black: 'Orbitron_900Black', // Headers
  mono: 'Orbitron_900Black', // Good for score
};

export const GAME_CONSTANTS = {
  GRID_SIZE: 20, // Number of cells per row/col
  TICK_RATE: 100, // Default speed (will be overridden by difficulty)
};

export const DIFFICULTY_LEVELS = {
  EASY: 150,
  MEDIUM: 100,
  HARD: 80,
};
