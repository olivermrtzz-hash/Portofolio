"use client"

import { useState, useRef } from "react"
import { Play, Pause, Volume2, VolumeX, Music, Info, ExternalLink, X } from "lucide-react"
import { playP3RHover, playP3RSelect } from "@/lib/p3r-audio"

export function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const lastAudibleVolume = useRef(0.5)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [isMuted, setIsMuted] = useState(false)
  const [showCredits, setShowCredits] = useState(false)

  const togglePlay = () => {
    playP3RSelect()
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.volume = isMuted ? 0 : volume
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch((err) => {
          console.log("Playback error:", err)
        })
    }
  }

  const toggleMute = () => {
    playP3RSelect()
    if (!audioRef.current) return
    if (isMuted) {
      const nextVolume = volume > 0 ? volume : lastAudibleVolume.current
      audioRef.current.volume = nextVolume
      setVolume(nextVolume)
      setIsMuted(false)
    } else {
      audioRef.current.volume = 0
      setIsMuted(true)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <audio
        ref={audioRef}
        src="/song.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {showCredits && (
        <div className="mb-3 w-80 bg-[#030816]/95 border-2 border-[#00e5ff] p-4 shadow-[0_0_30px_rgba(0,229,255,0.35)] animate-in fade-in slide-in-from-bottom-3 duration-200 font-sans">
          <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#00e5ff]/20">
            <span className="font-p3r font-black italic text-xs uppercase text-[#00e5ff] tracking-wider flex items-center gap-1.5">
              <Music className="size-3.5 text-[#00e5ff]" />
              AUDIO TRANSMISSION CREDIT
            </span>
            <button
              onClick={() => setShowCredits(false)}
              aria-label="Tutup kredit lagu"
              className="min-h-11 min-w-11 text-[#94a3b8] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00e5ff]"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="space-y-1.5 text-xs text-[#cbd5e1] font-mono">
            <div>
              <span className="text-[#94a3b8]">Song:</span>{" "}
              <strong className="text-white font-semibold">Shizuka</strong>
            </div>
            <div>
              <span className="text-[#94a3b8]">Composer:</span>{" "}
              <a
                href="https://www.youtube.com/channel/UCoZbM1a4PKQ6haa2Ap4TSdg"
                target="_blank"
                rel="noreferrer"
                className="text-[#00e5ff] hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>AERØHEAD</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
            <div>
              <span className="text-[#94a3b8]">License:</span>{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/3.0/"
                target="_blank"
                rel="noreferrer"
                className="text-[#facc15] hover:underline inline-flex items-center gap-1"
              >
                <span>Creative Commons (BY-SA 3.0)</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
            <div className="pt-2 border-t border-[#00e5ff]/15 text-[11px] text-[#94a3b8]">
              Music powered by{" "}
              <a
                href="https://breakingcopyright.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#38bdf8] hover:underline inline-flex items-center gap-1"
              >
                <span>BreakingCopyright</span>
                <ExternalLink className="size-2.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="group relative flex max-w-[calc(100vw-2rem)] items-center gap-2 border-2 border-[#00e5ff]/50 bg-[#061433]/95 px-2 py-2 shadow-[0_0_16px_rgba(0,229,255,0.2)] backdrop-blur-md transition-colors hover:border-[#00e5ff] sm:gap-2.5 sm:px-3">
        
        <button
          onClick={togglePlay}
          onMouseEnter={playP3RHover}
          aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
          title={isPlaying ? "Pause BGM" : "Play BGM"}
          className="flex size-11 shrink-0 items-center justify-center bg-[#00e5ff] text-[#030816] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isPlaying ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 fill-current translate-x-0.5" />
          )}
        </button>

        <div className="flex min-w-0 flex-col justify-center">
          <div className="flex items-center gap-2">
            <span className="font-p3r font-black italic text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
              <Music className="size-3 text-[#00e5ff]" />
              <span>Shizuka</span>
            </span>

            <div className="flex items-end gap-[3px] h-3.5">
              <span
                className={`w-[3px] bg-[#00e5ff] transition-all duration-300 ${
                  isPlaying ? "motion-safe:animate-pulse h-3.5" : "h-1 opacity-40"
                }`}
              />
              <span
                className={`w-[3px] bg-[#38bdf8] transition-all duration-300 ${
                  isPlaying ? "motion-safe:animate-pulse h-2 delay-100" : "h-1 opacity-40"
                }`}
              />
              <span
                className={`w-[3px] bg-[#facc15] transition-all duration-300 ${
                  isPlaying ? "motion-safe:animate-pulse h-3 delay-200" : "h-1 opacity-40"
                }`}
              />
              <span
                className={`w-[3px] bg-[#00e5ff] transition-all duration-300 ${
                  isPlaying ? "motion-safe:animate-pulse h-2.5 delay-150" : "h-1 opacity-40"
                }`}
              />
            </div>
          </div>

          <div className="font-mono text-[10px] text-[#7dd3fc] tracking-wider flex items-center gap-1.5">
            <span className="text-[#34d399] font-semibold">{isPlaying ? "PLAYING" : "PAUSED"}</span>
            <span className="text-[#64748b]">|</span>
            <span className="text-[#cbd5e1] truncate max-w-[100px]">AERØHEAD</span>
          </div>
        </div>

        <label className="flex min-h-11 items-center">
          <span className="sr-only">Volume musik</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            aria-label="Volume musik"
            onChange={(event) => {
              const nextVolume = Number(event.target.value)
              setVolume(nextVolume)
              setIsMuted(nextVolume === 0)
              if (nextVolume > 0) lastAudibleVolume.current = nextVolume
              if (audioRef.current) audioRef.current.volume = nextVolume
            }}
            className="w-12 cursor-pointer accent-[#00e5ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00e5ff] sm:w-16"
          />
        </label>

        <button
          onClick={() => setShowCredits(!showCredits)}
          onMouseEnter={playP3RHover}
          aria-label={showCredits ? "Sembunyikan kredit lagu" : "Tampilkan kredit lagu"}
          title="Lihat Credit Lagu"
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-[#00e5ff]/30 bg-[#030816] text-[#00e5ff] transition-colors hover:border-[#00e5ff] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00e5ff]"
        >
          <Info className="size-3.5" />
        </button>

        <button
          onClick={toggleMute}
          onMouseEnter={playP3RHover}
          aria-label={isMuted ? "Aktifkan suara" : "Matikan suara"}
          title={isMuted ? "Unmute" : "Mute"}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-[#00e5ff]/20 bg-[#030816] text-[#7dd3fc] transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00e5ff]"
        >
          {isMuted ? (
            <VolumeX className="size-3.5 text-red-400" />
          ) : (
            <Volume2 className="size-3.5" />
          )}
        </button>

      </div>
    </div>
  )
}
