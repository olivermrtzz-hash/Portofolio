"use client"

import { useRef, useState } from "react"

export function EditorialMusic() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [muted, setMuted] = useState(false)
  const [credits, setCredits] = useState(false)
  const [error, setError] = useState(false)

  const togglePlayback = async () => {
    if (!audio.current) return
    if (playing) {
      audio.current.pause()
      return
    }
    setError(false)
    audio.current.volume = muted ? 0 : volume
    try {
      await audio.current.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
      setError(true)
    }
  }

  return (
    <div className="bgm-player" aria-label="Pemutar musik">
      <audio ref={audio} src="/song.mp3" loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setError(true)} />
      <button className="bgm-button" type="button" onClick={togglePlayback} aria-label={playing ? "Jeda musik" : "Putar musik"}>{playing ? "Jeda" : "Putar"}</button>
      <div className="music-label"><span>Shizuka</span><small>AERØHEAD · {playing ? "Diputar" : "Jeda"}</small></div>
      <label className="music-volume"><span>Volume</span><input type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} aria-label="Volume musik" onChange={(event) => {
        const next = Number(event.currentTarget.value)
        setVolume(next)
        setMuted(next === 0)
        if (audio.current) audio.current.volume = next
      }} /></label>
      <button className="bgm-button" type="button" onClick={() => setCredits((value) => !value)} aria-expanded={credits}>{credits ? "Tutup kredit" : "Kredit lagu"}</button>
      {error && <p className="music-error" role="status">Audio tidak dapat dimuat. Periksa aset song.mp3.</p>}
      {credits && <div className="bgm-credits" role="note"><p>Lagu: Shizuka oleh AERØHEAD.</p><p>Lisensi: <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">Creative Commons BY-SA 3.0</a>.</p><p>Sumber: <a href="https://breakingcopyright.com" target="_blank" rel="noopener noreferrer">BreakingCopyright</a>.</p></div>}
    </div>
  )
}
