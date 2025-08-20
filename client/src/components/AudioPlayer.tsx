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

  // Multiple audio sources for reliability
  const audioSources = [
    "https://www.soundjay.com/misc/sounds/hotel-ambiance.mp3",
    "https://freesound.org/data/previews/316/316847_4939433-lq.mp3",
    "https://www.zapsplat.com/wp-content/uploads/2015/sound-effects-library/amzn_spa_hotel_lounge_lofi_ambience_loop_001_37843.mp3"
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume[0] / 100;
    audio.loop = true;

    // Auto-play on first user interaction
    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        playAudio();
      }
    };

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
    <div 
      className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg p-3 border border-gray-200 audio-player-controls"
      data-testid="audio-player"
    >
      <div className="flex items-center space-x-2">
        <Button
          size="sm"
          className="w-8 h-8 bg-etsy-orange text-white rounded-full hover:bg-orange-600 transition-colors p-0"
          onClick={togglePlay}
          data-testid="button-play-pause"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
        </Button>
        
        <div className="flex items-center space-x-1">
          <Volume2 className="w-3 h-3 text-etsy-grey" />
          <Slider
            value={volume}
            onValueChange={handleVolumeChange}
            max={100}
            min={0}
            step={1}
            className="w-16"
            data-testid="slider-volume"
          />
        </div>
        
        <span className="text-xs text-etsy-grey whitespace-nowrap">
          {t("hotelAmbiance")}
        </span>
      </div>
      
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
