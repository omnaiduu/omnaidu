import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { clipPlays } from './clip.ts'

describe('looping clip', () => {
  it('plays by itself only on screen', () => {
    assert.equal(clipPlays({ inView: true, calm: false, pressed: null }), true)
    assert.equal(clipPlays({ inView: false, calm: false, pressed: null }), false)
  })

  it('waits for a press with reduced motion or data saver', () => {
    assert.equal(clipPlays({ inView: true, calm: true, pressed: null }), false)
    assert.equal(clipPlays({ inView: true, calm: true, pressed: 'play' }), true)
  })

  it('stays paused after a press, also when it comes back on screen', () => {
    assert.equal(clipPlays({ inView: true, calm: false, pressed: 'pause' }), false)
  })

  it('never runs off screen, even when the reader pressed play', () => {
    assert.equal(clipPlays({ inView: false, calm: true, pressed: 'play' }), false)
  })
})
