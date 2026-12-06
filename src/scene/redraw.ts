import type { RootState } from '@react-three/fiber'

/**
 * The canvas only draws when asked (frameloop "demand") and the shadow map is only rebuilt when asked,
 * because the room is almost always still. Anything that moves calls this each frame until it settles:
 * it asks for the next frame, and with `shadows` also for fresh shadows, since it moved something
 * that casts them.
 */
export function redraw(state: RootState, shadows = false) {
  if (shadows) state.gl.shadowMap.needsUpdate = true
  state.invalidate()
}
