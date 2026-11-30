"use client";

import { useEffect, useState } from "react";

import { setVolume } from "@/redux/features/playerSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";

import CoverMusicPlayer from "./CoverMusicPlayer/CoverMusicPlayer";
import MiniPlayer from "./MiniPlayer";
import QueueSheet from "./QueueSheet";

import {
  usePlayerUI,
} from "./context/playerUIContext";

import { useAudioPlayer } from "@/entities/artist/hooks/useAudioPlayer";

import AudioAd from "@/components/player/AudioAd";

const MusicPlayer = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    try {
      const saved = localStorage.getItem("milify:player-volume");
      if (saved !== null && Number.isFinite(Number(saved))) dispatch(setVolume(Number(saved)));
    } catch {
      // Playback remains available when storage is disabled.
    }
  }, [dispatch]);

  const {
    isCoverOpen,
    openCover,
    closeCover,
  } = usePlayerUI();

  const [
    isOpenQueue,
    setIsOpenQueue,
  ] = useState(false);

  const {
    seekFromEvent,
    formatTime,

    handleNext,
    handlePrevious,

    showAd,
    currentAd,
    handleAdFinished,
  } = useAudioPlayer();

  const {
    progress,
    currentTime,
    duration,
    buffered,
    volume,
    queue,
    currentIndex,
  } = useAppSelector(
    (state) => state.player
  );

  const currentSong =
    queue[currentIndex];

  return (
    <>
      {/* Mini Player */}

      <MiniPlayer
        currentSong={currentSong}
        progress={progress}
        onOpenCover={openCover}
      />

      {/* Full Player */}

      {isCoverOpen && (
        <div className="h-screen">
          <CoverMusicPlayer
            buffered={buffered}
            onClose={closeCover}
            currentSong={currentSong}
            progress={progress}
            lowerTime={formatTime(currentTime)}
            higherTime={formatTime(duration)}
            handleSeek={seekFromEvent}
            onNext={handleNext}
            onPrevious={handlePrevious}
            setIsOpenQueue={setIsOpenQueue}
          />
          <label className="fixed bottom-4 start-4 z-[100] flex items-center gap-2 rounded-xl bg-neutral-900 px-3 py-2 text-white">
            <span className="sr-only">صدای پخش</span>
            <input type="range" min={0} max={1} step={0.01} value={volume} onChange={event => {
              const value = event.currentTarget.valueAsNumber;
              dispatch(setVolume(value));
              try { localStorage.setItem("milify:player-volume", String(value)); } catch {}
            }} />
          </label>
        </div>
      )}

      {/* Queue */}

      {isOpenQueue && (
        <QueueSheet
          onClose={() =>
            setIsOpenQueue(false)
          }
        />
      )}

      {/* Audio Ad */}

      {showAd && currentAd && (
        <AudioAd
          ad={currentAd}
          onFinished={handleAdFinished}
        />
      )}
    </>
  );
};

export default MusicPlayer;