import reducer, { reorderUpcoming, setQueue, setVolume, toggleRepeatTrack, type Song } from "./playerSlice";

const song = (id: number) => ({ id, unique_id: String(id) } as Song);

test("shuffle only rearranges upcoming songs and preserves the selected track", () => {
  const tracks = [song(1), song(2), song(3), song(4)];
  const initial = reducer(undefined, setQueue({ songs: tracks, startIndex: 1 }));
  const result = reducer(initial, reorderUpcoming([tracks[3], tracks[2]]));
  expect(result.currentIndex).toBe(1);
  expect(result.queue.map(item => item.id)).toEqual([1, 2, 4, 3]);
  expect(result.isPlaying).toBe(true);
});

test("repeat toggles and the volume remains in the valid HTML audio range", () => {
  const result = reducer(undefined, toggleRepeatTrack());
  expect(result.repeatTrack).toBe(true);
  expect(reducer(result, toggleRepeatTrack()).repeatTrack).toBe(false);
  expect(reducer(result, setVolume(1.5)).volume).toBe(1);
  expect(reducer(result, setVolume(-1)).volume).toBe(0);
});
