/** Whether a looping clip should be moving right now. What the reader pressed wins over the default. */
export function clipPlays(state: { inView: boolean; calm: boolean; pressed: 'play' | 'pause' | null }) {
  if (!state.inView || state.pressed === 'pause') return false
  return state.pressed === 'play' || !state.calm
}
