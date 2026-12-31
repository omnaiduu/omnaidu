'use client'

import * as React from 'react'
import { clipPlays } from '~/lib/clip'

/** Reduced motion or data saver: the poster stays until the reader presses play. */
function wantsCalm() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData === true
}

/**
 * A short silent clip that loops while it is on screen (`:::demo{loop="true"}`). The poster is
 * there from the start, and the video file is asked for only when the clip is near the screen.
 */
export function LoopClip({
  src,
  poster,
  alt,
  caption,
}: {
  src: string
  poster: string
  alt?: string
  caption?: string
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const video = React.useRef<HTMLVideoElement>(null)
  const [near, setNear] = React.useState(false)
  const [inView, setInView] = React.useState(false)
  const [calm, setCalm] = React.useState(true)
  const [pressed, setPressed] = React.useState<'play' | 'pause' | null>(null)
  const [moving, setMoving] = React.useState(false)
  const plays = clipPlays({ inView, calm, pressed })
  const load = near && (!calm || pressed !== null)

  React.useEffect(() => {
    if (!box.current) return
    setCalm(wantsCalm())
    const nearby = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setNear(true)
    }, { rootMargin: '400px 0px' })
    const visible = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting === true), {
      threshold: 0.4,
    })
    nearby.observe(box.current)
    visible.observe(box.current)
    return () => {
      nearby.disconnect()
      visible.disconnect()
    }
  }, [])

  React.useEffect(() => {
    const node = video.current
    if (!node) return
    // React does not write the muted attribute, and browsers refuse to start a clip with sound.
    node.muted = true
    if (plays) void node.play().catch(() => {})
    else node.pause()
  }, [plays, load])

  return (
    <figure className="mdx-figure loop-clip">
      <div className="loop-clip-stage" ref={box}>
        <img src={poster} alt={alt ?? ''} width={1280} height={720} loading="lazy" decoding="async" />
        {load ? (
          <video
            ref={video}
            src={src}
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden
            tabIndex={-1}
            disablePictureInPicture
            onPlaying={() => setMoving(true)}
            onPause={() => setMoving(false)}
          />
        ) : null}
        <button
          type="button"
          className="loop-clip-button"
          aria-label={moving ? 'Pause clip' : 'Play clip'}
          onClick={() => setPressed(moving ? 'pause' : 'play')}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
            <path d={moving ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z'} />
          </svg>
        </button>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
