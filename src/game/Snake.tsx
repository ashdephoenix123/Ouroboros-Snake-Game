import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Coordinate } from '../types';
import { COLORS } from '../constants/theme';

interface SnakeProps {
  snake: Coordinate[];
  cellSize: number;
  speed: number;
}

const SnakeSegment = ({ x, y, cellSize, isHead, speed }: { x: number, y: number, cellSize: number, isHead: boolean, speed: number }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: withTiming(x * cellSize, { duration: speed }) },
        { translateY: withTiming(y * cellSize, { duration: speed }) },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.segment,
        {
          width: cellSize,
          height: cellSize,
          backgroundColor: isHead ? COLORS.primary : COLORS.snakeBody,
          borderRadius: isHead ? cellSize / 3 : cellSize / 5,
          zIndex: isHead ? 2 : 1,
        },
        animatedStyle,
      ]}
    />
  );
};

export const Snake: React.FC<SnakeProps> = ({ snake, cellSize, speed }) => {
  return (
    <>
      {snake.map((segment, index) => (
        <SnakeSegment
          key={`${index}`} // Using index as key is tricky for movement animation if we pop/unshift. 
          // Ideally we need unique IDs for segments to animate them properly "flowing".
          // But for a simple snake, index-based key might cause segments to "jump" to the next position instead of flowing.
          // Actually, if we use index, the segment at index 0 (Head) moves to new pos. Segment at index 1 moves to old head pos.
          // This creates the "following" effect naturally with `withTiming`.
          x={segment.x}
          y={segment.y}
          cellSize={cellSize}
          isHead={index === 0}
          speed={speed}
        />
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  segment: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
    elevation: 5,
  },
});
