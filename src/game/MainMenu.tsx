import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { COLORS, FONTS } from '../constants/theme';
import { Difficulty } from '../types';

import { useSound } from '../context/SoundContext';

interface MainMenuProps {
  onStart: (difficulty: Difficulty) => void;
  highScore: number;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStart, highScore }) => {
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<Difficulty>(Difficulty.MEDIUM);
  const { playMusic, stopMusic, playSoundEffect } = useSound();

  React.useEffect(() => {
    playMusic('MENU');
  }, []);
const handleStart = () => {
    playSoundEffect('CLICK');
    stopMusic();
    onStart(selectedDifficulty);
  };

  return (
    <View style={styles.container}>
      <Animated.Text entering={FadeInDown.delay(100).springify()} style={styles.title}>
        OUROBOROS
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(200).springify()} style={styles.subtitle}>
        THE ETERNAL CYCLE
      </Animated.Text>
      
      <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.scoreContainer}>
        <Text style={styles.highScoreLabel}>HIGH SCORE</Text>
        <Text style={styles.highScoreValue}>{highScore}</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(500).springify()} style={styles.difficultyContainer}>
        <Text style={styles.difficultyLabel}>SELECT DIFFICULTY</Text>
        <View style={styles.difficultyButtons}>
          {Object.values(Difficulty).map((diff) => (
            <TouchableOpacity
              key={diff}
              style={[
                styles.diffButton,
                selectedDifficulty === diff && styles.diffButtonActive,
              ]}
              onPress={() => {
                playSoundEffect('CLICK');
                setSelectedDifficulty(diff);
              }}
            >
              <Text
                style={[
                  styles.diffButtonText,
                  selectedDifficulty === diff && styles.diffButtonTextActive,
                ]}
              >
                {diff}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <TouchableOpacity style={styles.startButton} onPress={handleStart}>
          <Text style={styles.startButtonText}>INITIATE</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    zIndex: 20,
    padding: 20,
  },
  title: {
    fontFamily: 'Orbitron_900Black',
    fontSize: 42, // Slightly smaller to fit Orbitron width
    color: COLORS.primary,
    letterSpacing: 4,
    marginBottom: 8,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Orbitron_400Regular',
    fontSize: 14,
    color: COLORS.textDim,
    letterSpacing: 6,
    marginBottom: 60,
    textAlign: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  highScoreLabel: {
    fontFamily: 'Orbitron_400Regular',
    color: COLORS.textDim,
    fontSize: 12,
    marginBottom: 8,
    letterSpacing: 2,
  },
  highScoreValue: {
    fontFamily: 'Orbitron_700Bold',
    color: COLORS.text,
    fontSize: 32,
  },
  difficultyContainer: {
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
  difficultyLabel: {
    fontFamily: 'Orbitron_400Regular',
    color: COLORS.textDim,
    fontSize: 12,
    marginBottom: 16,
    letterSpacing: 2,
  },
  difficultyButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  diffButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.textDim,
    backgroundColor: 'transparent',
  },
  diffButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(0, 255, 157, 0.1)',
  },
  diffButtonText: {
    fontFamily: 'Orbitron_400Regular',
    color: COLORS.textDim,
    fontSize: 12,
  },
  diffButtonTextActive: {
    color: COLORS.primary,
    fontFamily: 'Orbitron_700Bold',
  },
  startButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  startButtonText: {
    fontFamily: 'Orbitron_700Bold',
    color: COLORS.primary,
    fontSize: 18,
    letterSpacing: 2,
  },
});
