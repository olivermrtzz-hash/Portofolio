const WAVE_BACK = "M0 58 C100 18 200 18 300 58 S500 98 600 58 S800 18 900 58 S1100 98 1200 58 L1200 120 L0 120 Z"
const WAVE_FRONT = "M0 48 C100 78 200 78 300 48 S500 18 600 48 S800 78 900 48 S1100 18 1200 48 L1200 120 L0 120 Z"

export function OceanWave() {
  return (
    <div className="ocean-wave" aria-hidden="true">
      <div className="ocean-wave-art">
        <div className="ocean-wave-track ocean-wave-track-back">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d={WAVE_BACK} /></svg>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d={WAVE_BACK} /></svg>
        </div>
        <div className="ocean-wave-track ocean-wave-track-front">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d={WAVE_FRONT} /></svg>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d={WAVE_FRONT} /></svg>
        </div>
      </div>
    </div>
  )
}
