import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, Volume2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function AudioPlayer() {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([50]);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Multiple audio sources for relaxing background music
  const audioSources = [
    "https://archive.org/download/RoyaltyFreeBackgroundMusic/Peaceful_Piano.mp3",
    "https://archive.org/download/ambient-music-for-video/Piano%20Moment.mp3",
    "https://archive.org/download/RoyaltyFreeBackgroundMusic/Spa_Relaxation.mp3"
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume[0] / 100;
    audio.loop = true;

    // Auto-play immediately and on first user interaction
    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        playAudio();
      }
    };

    // Try to play immediately
    setTimeout(() => playAudio(), 1000);
    
    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [hasInteracted, volume]);

  const playAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.log("Audio autoplay prevented:", error);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error toggling audio:", error);
    }
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = newVolume[0] / 100;
    }
  };

  return (
    <div className="hidden">
      {/* Hidden audio player - music plays automatically without controls */}
      
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
        onLoadedData={() => {
          // Set volume when audio is loaded
          if (audioRef.current) {
            audioRef.current.volume = volume[0] / 100;
          }
        }}
        onError={(e) => {
          console.log("Audio error:", e);
          // Try next source if current fails
          const audio = audioRef.current;
          if (audio) {
            const currentSrc = audio.src;
            const currentIndex = audioSources.findIndex(src => currentSrc.includes(src));
            const nextIndex = (currentIndex + 1) % audioSources.length;
            if (nextIndex !== currentIndex) {
              audio.src = audioSources[nextIndex];
            }
          }
        }}
        data-testid="audio-element"
      >
        {audioSources.map((src, index) => (
          <source key={index} src={src} type="audio/mpeg" />
        ))}
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
