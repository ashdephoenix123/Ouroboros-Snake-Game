import React, { useState } from 'react';
import { View, StyleSheet, LayoutChangeEvent, Text, TouchableOpacity } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { Snake } from './Snake';
import { Food } from './Food';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { Coordinate, Direction } from '../types';
import { COLORS, GAME_CONSTANTS, DIFFICULTY_LEVELS, FONTS } from '../constants/theme';

import { Difficulty } from '../types';

import { useSound } from '../context/SoundContext';

interface GameBoardProps {
  difficulty: Difficulty;
  onHome: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ difficulty, onHome }) => {
  const { snake, food, direction, isGameOver, score, changeDirection, resetGame, isPaused, pauseGame } = useSnakeGame(difficulty);
  const { playMusic, playSoundEffect, stopMusic } = useSound();

  // Stop any background music when game starts (fixes overlap)
  React.useEffect(() => {
    stopMusic();
  }, []);

  // Play "Eat" sound when score increases
  React.useEffect(() => {
    if (score > 0) {
      playSoundEffect('EAT');
    }
  }, [score]);

  // Handle Game Over sound (SFX only)
  React.useEffect(() => {
    if (isGameOver) {
      playSoundEffect('COLLIDE');
      // playMusic('GAMEOVER'); // Removed as requested
    }
  }, [isGameOver]);

  const handlePause = () => {
    playSoundEffect('CLICK');
    pauseGame();
  };

  const handleResume = () => {
    playSoundEffect('CLICK');
    pauseGame(); // Toggle pause
  };

  const handleRestart = () => {
    playSoundEffect('CLICK');
    resetGame();
  };
  
  const handleHomePress = () => {
    playSoundEffect('CLICK');
    playMusic('MENU');
    onHome();
  };
  const [boardLayout, setBoardLayout] = useState({ width: 0, height: 0 });

  const onLayout = (event: LayoutChangeEvent) => {
    setBoardLayout(event.nativeEvent.layout);
  };

  // Calculate cell size based on board width and grid size
  const cellSize = boardLayout.width / GAME_CONSTANTS.GRID_SIZE;
  const tickRate = React.useMemo(() => DIFFICULTY_LEVELS[difficulty], [difficulty]);

  // Gestures
  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      const { translationX, translationY } = e;
      if (Math.abs(translationX) > Math.abs(translationY)) {
        if (translationX > 0) changeDirection(Direction.RIGHT);
        else changeDirection(Direction.LEFT);
      } else {
        if (translationY > 0) changeDirection(Direction.DOWN);
        else changeDirection(Direction.UP);
      }
    })
    .runOnJS(true);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GestureDetector gesture={panGesture}>
        <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
        <TouchableOpacity style={styles.pauseButton} onPress={handlePause}>
          <Text style={styles.pauseButtonText}>{isPaused ? 'RESUME' : 'PAUSE'}</Text>
        </TouchableOpacity>
      </View>

          <View 
            style={[styles.board, { height: boardLayout.width, borderColor: COLORS.grid }]} // Square board
            onLayout={onLayout}
          >
            {boardLayout.width > 0 && (
              <>
                <Snake snake={snake} cellSize={cellSize} speed={tickRate} />
                <Food position={food} cellSize={cellSize} />
              </>
            )}
          </View>

          {isGameOver && (
            <View style={styles.gameOverOverlay}>
              <View style={styles.gameOverCard}>
                <Text style={styles.gameOverText}>GAME OVER</Text>
                <Text style={styles.finalScore}>Final Score: {score}</Text>
                <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButton} onPress={handleRestart}>
                <Text style={styles.modalButtonText}>PLAY AGAIN</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.homeButton]} onPress={handleHomePress}>
                <Text style={[styles.modalButtonText, styles.homeButtonText]}>HOME</Text>
              </TouchableOpacity>
            </View>
            </View>
            </View>
          )}

           {isPaused && !isGameOver && (
            <View style={styles.pauseOverlay}>
              <Text style={styles.pauseTitle}>PAUSED</Text>
              <TouchableOpacity style={styles.resumeButton} onPress={handleResume}>
                <Text style={styles.resumeButtonText}>RESUME</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  scoreLabel: {
    fontFamily: FONTS.regular,
    color: COLORS.textDim,
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 4,
  },
  score: {
    color: COLORS.primary,
    fontSize: 32,
    fontFamily: FONTS.mono,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  pauseButton: {
    padding: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  pauseText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  board: {
    width: '100%',
    backgroundColor: 'rgba(20,20,20,0.8)', // Semi-transparent
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  gameOverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  gameOverCard: {
    backgroundColor: COLORS.surface,
    padding: 40,
    borderRadius: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    width: '80%',
  },
  gameOverText: {
    fontFamily: FONTS.black, // or FONTS.mono/bold if black not defined
    color: COLORS.food, // Red
    fontSize: 28,
    marginBottom: 10,
    letterSpacing: 2,
    textAlign: 'center',
  },
  finalScore: {
    fontFamily: FONTS.regular,
    color: COLORS.text,
    fontSize: 18,
    marginBottom: 30,
  },
  restartButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },
  restartButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  homeButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: COLORS.primary,
    width: '100%',
    alignItems: 'center',
  },
  homeButtonText: {
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    fontSize: 14,
    letterSpacing: 1,
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 90,
  },
  pauseTitle: {
    fontFamily: FONTS.bold,
    color: COLORS.text,
    fontSize: 32,
    marginBottom: 20,
    letterSpacing: 4,
  },
  resumeButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  resumeButtonText: {
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    fontSize: 16,
  },
  scoreContainer: {
    alignItems: 'flex-start',
  },
  scoreValue: {
    color: COLORS.primary,
    fontSize: 32,
    fontFamily: FONTS.mono,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  pauseButtonText: {
    fontFamily: FONTS.bold,
    color: COLORS.text,
    fontSize: 12,
  },
  modalButtons: {
    width: '100%',
    gap: 10,
  },
  modalButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  modalButtonText: {
    fontFamily: FONTS.bold,
    color: '#000',
    fontSize: 16,
    letterSpacing: 1,
  },
});
