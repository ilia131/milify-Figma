import Shuffle from "@/public/Icons/Shuffle";
import BackButtonIcon from "@/public/Icons/BackButtonIcon";
import PauseCircle from "@/public/Icons/PauseCircle";
import NextButtonIcon from "@/public/Icons/NextButtonIcon";
import { Repeat1 } from "lucide-react";
import PlayCircle from "@/public/Icons/PlayCircle";

import {
  useAppDispatch,
  useAppSelector,
} from "@/redux/hook";

import {
  togglePlay,
  reorderUpcoming,
  toggleRepeatTrack,
} from "@/redux/features/playerSlice";

const MpPlayerButtons = ({
  onNext,
  onPrevious
}: {
  onNext: () => void;
  onPrevious :  ()=>void

}) => {
  const dispatch = useAppDispatch();

  const {
    isPlaying,
    queue,
    currentIndex,
    repeatTrack,
  } = useAppSelector(
    (state) => state.player
  );

  const disabled =
    queue.length === 0;

  function shuffleUpcoming() {
    const tracks = queue.slice(currentIndex + 1);
    for (let index = tracks.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1));
      [tracks[index], tracks[target]] = [tracks[target], tracks[index]];
    }
    dispatch(reorderUpcoming(tracks));
  }

  return (
    <div className="flex justify-between mt-2 mx-1 items-center">

      {/* Shuffle */}
      <button
        className="text-white"
        aria-label="ترتیب تصادفی آهنگ‌های بعدی"
        onClick={shuffleUpcoming}
        type="button"
        disabled={queue.length - currentIndex < 3}
      >
        <Shuffle />
      </button>

      {/* Previous */}
      <button
        type="button"
        disabled={disabled}
        onClick={onPrevious}
      >
        <BackButtonIcon />
      </button>

      {/* Play / Pause */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => dispatch(togglePlay())}
      >
        {isPlaying ? (
          <PauseCircle />
        ) : (
          <PlayCircle />
        )}
      </button>

      {/* Next */}
      <button
        type="button"
        disabled={disabled}
        onClick={onNext}
      >
        <NextButtonIcon />
      </button>

      {/* Timer */}
      <button
        type="button"
        aria-label="تکرار آهنگ"
        aria-pressed={repeatTrack}
        onClick={() => dispatch(toggleRepeatTrack())}
        disabled={disabled}
        className={repeatTrack ? "text-green-400" : "text-white"}
      >
        <Repeat1 />
      </button>

    </div>
  );
};

export default MpPlayerButtons;