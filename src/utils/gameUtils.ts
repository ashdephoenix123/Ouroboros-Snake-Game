import { Coordinate, Direction } from '../types';
import { GAME_CONSTANTS } from '../constants/theme';

export const checkCollision = (head: Coordinate, snake: Coordinate[]): boolean => {
  // Check self-collision
  // Start from index 1 because index 0 is the head itself (in the new state potentially) 
  // or depending on when we check. 
  // Usually we check if head matches any body part.
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }
  return false;
};

export const checkWallCollision = (head: Coordinate, maxGridSize: number): boolean => {
  return (
    head.x < 0 ||
    head.x >= maxGridSize ||
    head.y < 0 ||
    head.y >= maxGridSize
  );
};

export const generateFood = (snake: Coordinate[], maxGridSize: number): Coordinate => {
  let food: Coordinate;
  let isColliding;
  
  do {
    food = {
      x: Math.floor(Math.random() * maxGridSize),
      y: Math.floor(Math.random() * maxGridSize),
    };
    
    // Check if food spawns on snake
    isColliding = snake.some(segment => segment.x === food.x && segment.y === food.y);
  } while (isColliding);
  
  return food;
};

export const getNextHeadPosition = (head: Coordinate, direction: Direction): Coordinate => {
  switch (direction) {
    case Direction.UP:
      return { x: head.x, y: head.y - 1 };
    case Direction.DOWN:
      return { x: head.x, y: head.y + 1 };
    case Direction.LEFT:
      return { x: head.x - 1, y: head.y };
    case Direction.RIGHT:
      return { x: head.x + 1, y: head.y };
    default:
      return head;
  }
};
