import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

const NOTES = ['♪', '♫', '♬', '♩'];

export default function DancingCat({ isPlaying, speed }) {
  const duration = (1.2 / speed).toFixed(2);
  const tailDuration = (0.6 / speed).toFixed(2);

  return (
    <div className="dancing-cat-wrapper">
      {/* 배경 파동 */}
      <div className="pulse-ring" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
      <div className="pulse-ring pulse-ring--delay" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />

      {/* 음표들 */}
      {NOTES.map((note, i) => (
        <span
          key={i}
          className={`music-note music-note--${i}`}
          style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
        >
          {note}
        </span>
      ))}

      {/* 반짝이는 별 */}
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className={`sparkle sparkle--${i}`}
          style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
        >
          ★
        </span>
      ))}

      {/* 고양이 본체 */}
      <div
        className="cat-container"
        style={{
          animation: isPlaying ? `dance ${duration}s ease-in-out infinite` : 'none',
        }}
      >
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          style={{
            '--tail-duration': `${tailDuration}s`,
            animationPlayState: isPlaying ? 'running' : 'paused',
          }}
        />
        {!isPlaying && <div className="paused-overlay">😴 Zzz...</div>}
      </div>

      {/* 바닥 그림자 */}
      <div
        className="cat-shadow"
        style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
      />
    </div>
  );
}
