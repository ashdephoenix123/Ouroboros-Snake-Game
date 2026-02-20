import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Layout } from './src/components/Layout';
import { GameBoard } from './src/game/GameBoard';
import { MainMenu } from './src/game/MainMenu';

import { SoundProvider } from './src/context/SoundContext';
import { Difficulty } from './src/types';

import { useFonts, Orbitron_400Regular, Orbitron_700Bold, Orbitron_900Black } from '@expo-google-fonts/orbitron';

export default function App() {
  const [fontsLoaded] = useFonts({
    Orbitron_400Regular,
    Orbitron_700Bold,
    Orbitron_900Black,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  
  const handleStartGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setIsPlaying(true);
  };

  if (!fontsLoaded) {
    return null; // Or a loading spinner
  }

  return (
    <SoundProvider>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Layout>
            {isPlaying ? (
              <GameBoard difficulty={difficulty} onHome={() => setIsPlaying(false)} />
            ) : (
              <MainMenu onStart={handleStartGame} highScore={0} />
            )}
            <StatusBar style="light" />
          </Layout>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </SoundProvider>
  );
}
