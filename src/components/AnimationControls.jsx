import './AnimationControls.css';

const SPEEDS = [
  { label: '느리게', value: 0.5 },
  { label: '보통', value: 1 },
  { label: '빠르게', value: 2 },
  { label: '초고속!', value: 3 },
];

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls" role="region" aria-label="애니메이션 컨트롤">
      <button
        className={`btn-toggle ${isPlaying ? 'btn-toggle--playing' : 'btn-toggle--paused'}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '춤 멈추기' : '춤 시작하기'}
      >
        {isPlaying ? '⏸ 멈추기' : '▶ 춤춰!'}
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        <p className="speed-label">속도</p>
        <div className="speed-buttons">
          {SPEEDS.map(({ label, value }) => (
            <button
              key={value}
              className={`btn-speed ${speed === value ? 'btn-speed--active' : ''}`}
              onClick={() => onSpeedChange(value)}
              aria-pressed={speed === value}
              aria-label={`속도 ${label}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
