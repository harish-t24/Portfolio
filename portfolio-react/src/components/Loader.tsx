import { useEffect, useState } from 'react';

export function Loader() {
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(100, value + 5);
      setPercent(value);

      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setHidden(true);
        }, 180);
      }
    }, 18);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`loader${hidden ? ' hide' : ''}`}
      id="loader"
      style={hidden ? { pointerEvents: 'none' } : undefined}
    >
      <div className="loader-container">
        <div className="loader-circle">
          <span>HT</span>
        </div>

        <h2>Harish T</h2>
        <h4>Full Stack Developer</h4>
        <p>Crafting Modern Web Experiences...</p>

        <div className="loader-progress">
          <div className="loader-fill" id="loaderFill" style={{ width: `${percent}%` }} />
        </div>

        <div className="loading-text">
          Loading <span id="loadingPercent">{percent}%</span>
        </div>
      </div>
    </div>
  );
}
