import * as React from 'react'
import { DemoPlayer } from '~/components/DemoPlayer'
import { LoopClip } from '~/components/LoopClip'
import { nodeText } from '~/lib/node-text'

export function MdxDemo({
  src,
  poster,
  captions,
  loop,
  alt,
  children,
}: {
  src?: string
  poster?: string
  captions?: string
  /** "true": a short silent clip that plays by itself while it is on screen. Needs a poster. */
  loop?: string
  alt?: string
  children?: React.ReactNode
}) {
  if (!src) return null
  const caption = nodeText(children).trim() || undefined
  if (loop === 'true' && poster) return <LoopClip src={src} poster={poster} alt={alt} caption={caption} />
  return <DemoPlayer src={src} poster={poster} captions={captions} caption={caption} />
}
