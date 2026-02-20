import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';

type MusicType = 'MENU' | 'GAMEOVER';
type SoundEffectType = 'EAT' | 'COLLIDE' | 'CLICK';

interface SoundContextType {
  playMusic: (type: MusicType) => Promise<void>;
  playSoundEffect: (type: SoundEffectType) => Promise<void>;
  stopMusic: () => Promise<void>;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

// Placeholder URLs for royalty-free music
// Ideally, these should be local files in assets/sounds/
const MUSIC_URLS = {
  MENU: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Reliability Test Track 1
  GAMEOVER: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Reliability Test Track 3
};

const SFX_URLS: { [key in SoundEffectType]: any } = {
  EAT: { uri: 'https://raw.githubusercontent.com/joshwcomeau/use-sound/master/stories/sounds/pop-down.mp3' },
  COLLIDE: require('../../assetssounds/error.mp3'),
  CLICK: { uri: 'https://cdn.freesound.org/previews/256/256116_4486188-lq.mp3' }, // Simple click sound
};

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentType, setCurrentType] = useState<MusicType | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const stopMusic = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
        setSound(null);
        setCurrentType(null);
      } catch (error) {
        console.log('Error stopping sound', error);
      }
    }
  };

  const playMusic = async (type: MusicType) => {
    if (isMuted) return;
    if (currentType === type && soundRef.current) return; // Already playing this track

    try {
      // detailed logging for debugging
      // console.log(`Attempting to play: ${type}`);
      
      await stopMusic();

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: MUSIC_URLS[type] },
        { shouldPlay: true, isLooping: true, volume: 0.5 }
      );

      soundRef.current = newSound;
      setSound(newSound);
      setCurrentType(type);
    } catch (error) {
      console.log(`Error playing ${type} music`, error);
    }
  };

  const playSoundEffect = async (type: SoundEffectType) => {
    if (isMuted) return;
    try {
      const source = SFX_URLS[type];
      const { sound: sfx } = await Audio.Sound.createAsync(
        source,
        { shouldPlay: true }
      );
      
      // Auto-unload after playback
      sfx.setOnPlaybackStatusUpdate(async (status) => {
        if (status.isLoaded && status.didJustFinish) {
          await sfx.unloadAsync();
        }
      });
    } catch (error) {
      console.log(`Error playing SFX ${type}`, error);
    }
  };

  const toggleMute = async () => {
    setIsMuted(prev => !prev);
    if (!isMuted) {
      // Muting: stop current music
      await stopMusic();
    } else {
      // Unmuting: resume/restart current intended track if known, or just wait for next event
      // For simplicity, we just stop. Valid use case: user toggles mute off, music starts next time playMusic is called.
      // If we wanted to resume, we'd need to track "last intended type".
      if (currentType) {
        playMusic(currentType);
      }
    }
  };

  return (
    <SoundContext.Provider value={{ playMusic, stopMusic, isMuted, toggleMute, playSoundEffect }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (context === undefined) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};
