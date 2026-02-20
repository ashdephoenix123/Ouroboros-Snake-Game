export interface Coordinate {
  x: number;
  y: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
}

export interface GameState {
  snake: Coordinate[];
  food: Coordinate;
  score: number;
  isGameOver: boolean;
  isPaused: boolean;
  highScore: number;
}
