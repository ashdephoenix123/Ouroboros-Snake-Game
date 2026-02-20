import { useState, useCallback, useEffect, useRef } from 'react';
import { runOnJS } from 'react-native-reanimated';
import { Coordinate, Direction, GameState } from '../types';
import { checkCollision, checkWallCollision, generateFood, getNextHeadPosition } from '../utils/gameUtils';
import { GAME_CONSTANTS } from '../constants/theme';
import * as Haptics from 'expo-haptics';

const INITIAL_SNAKE: Coordinate[] = [
  { x: 5, y: 5 },
  { x: 5, y: 6 },
  { x: 5, y: 7 },
];

const INITIAL_DIRECTION = Direction.UP;

import { Difficulty } from '../types';
import { DIFFICULTY_LEVELS } from '../constants/theme';

export const useSnakeGame = (difficulty: Difficulty = Difficulty.MEDIUM) => {
  const [snake, setSnake] = useState<Coordinate[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Coordinate>({ x: 10, y: 10 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);

  // We need a ref for direction to avoid closure staleness in the interval if we don't use functional updates carefully
  // But functional update for setSnake can access current snake. 
  // However, direction changes need to be immediate for next tick.
  const directionRef = useRef(INITIAL_DIRECTION);
  const snakeRef = useRef(INITIAL_SNAKE); // To access latest snake in gesture handlers if needed without re-renders

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = getNextHeadPosition(head, directionRef.current);

      // Check collisions
      if (
        checkWallCollision(newHead, GAME_CONSTANTS.GRID_SIZE) ||
        checkCollision(newHead, prevSnake)
      ) {
        setIsGameOver(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 1);
        setFood(generateFood(newSnake, GAME_CONSTANTS.GRID_SIZE));
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        // Don't pop the tail, so it grows
      } else {
        newSnake.pop(); // Remove tail
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const tickRate = DIFFICULTY_LEVELS[difficulty];
    const gameLoop = setInterval(moveSnake, tickRate);

    return () => clearInterval(gameLoop);
  }, [moveSnake, isGameOver, isPaused, difficulty]);

  const changeDirection = useCallback((newDirection: Direction) => {
    // Prevent 180 degree turns
    const currentDir = directionRef.current;
    if (
      (newDirection === Direction.UP && currentDir === Direction.DOWN) ||
      (newDirection === Direction.DOWN && currentDir === Direction.UP) ||
      (newDirection === Direction.LEFT && currentDir === Direction.RIGHT) ||
      (newDirection === Direction.RIGHT && currentDir === Direction.LEFT)
    ) {
      return;
    }
    setDirection(newDirection);
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood({ x: 10, y: 10 }); // Or random
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  }, []);

  const pauseGame = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  return {
    snake,
    food,
    direction,
    isGameOver,
    isPaused,
    score,
    changeDirection,
    resetGame,
    pauseGame,
  };
};
