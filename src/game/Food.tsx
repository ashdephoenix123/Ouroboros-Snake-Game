import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withRepeat, 
  withSequence, 
  withTiming, 
  useSharedValue, 
  Easing 
} from 'react-native-reanimated';
import { Coordinate } from '../types';
import { COLORS } from '../constants/theme';

interface FoodProps {
  position: Coordinate;
  cellSize: number;
}

export const Food: React.FC<FoodProps> = ({ position, cellSize }) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 500, easing: Easing.ease }),
        withTiming(1, { duration: 500, easing: Easing.ease })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      top: position.y * cellSize,
      left: position.x * cellSize,
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Animated.View
      style={[
        styles.food,
        {
          width: cellSize,
          height: cellSize,
          borderRadius: cellSize / 2,
        },
        animatedStyle,
      ]}
    >
        <Animated.View style={[styles.innerGlow, { borderRadius: cellSize / 2 }]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  food: {
    position: 'absolute',
    backgroundColor: COLORS.food,
    shadowColor: COLORS.food,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerGlow: {
      width: '60%',
      height: '60%',
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
  }
});
