import React from 'react';
import SiteLinks from './SiteLinks';

const BUY_ME_A_COFFEE_URL = 'https://www.buymeacoffee.com/harrisonbecker';

const StartScreen = ({ 
  onPlayMini,
  onPlayFull, 
  onShowInstructions,
  onShowStats,
  onShowHighScores,
  todayStr,
  puzzleNumber,
  puzzleNumberMini,
  streakMini = { count: 0, wonToday: false, needsPlayToday: false },
  streakFull = { count: 0, wonToday: false, needsPlayToday: false },
}) => {
  const mobileButton = {
    padding: "10px 20px",
    fontSize: "clamp(14px, 2.5vw, 16px)",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#303036",
    color: "white",
    width: "100%",
    maxWidth: "300px",
    cursor: "pointer",
    touchAction: "manipulation",
    transition: "background 0.2s, transform 0.1s",
    display: "block",
    margin: "0 auto",
  };

  const playButtonStyle = {
    ...mobileButton,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "300px",
    boxSizing: "border-box",
  };

  const streakSuffix = (count) =>
    count > 0 ? ` (${count} day${count === 1 ? "" : "s"} streak)` : "";

  return (
    <main style={{ textAlign: 'center', padding: '50px 10px' }}>
      <header>
        <img
          src={`${process.env.PUBLIC_URL}/SUMS_logo.png`}
          alt="SUMS"
          style={{ maxWidth: "200px", marginBottom: "12px" }}
        />
        <h1 style={{
          fontSize: '1.2rem',
          fontWeight: 600,
          margin: '0 0 8px',
          color: '#303036',
          letterSpacing: '0.01em',
        }}>
          Daily Number Puzzle Game
        </h1>
        <p style={{
          maxWidth: '420px',
          margin: '0 auto 24px',
          color: '#555',
          fontSize: '0.95rem',
          lineHeight: 1.5,
        }}>
          A free logic puzzle that mixes addition with spatial reasoning. New puzzles every day.
        </p>
      </header>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <button onClick={onPlayMini} style={playButtonStyle}>
          Play Mini SUMS{streakSuffix(streakMini.count)}
        </button>

        <button onClick={onPlayFull} style={playButtonStyle}>
          Play SUMS{streakSuffix(streakFull.count)}
        </button>

        <button onClick={onShowInstructions} style={mobileButton}>
          How to play
        </button>

        <button onClick={onShowStats} style={mobileButton}>
          Personal Statistics
        </button>

        <button onClick={onShowHighScores} style={mobileButton}>
          Today's High Scores
        </button>
      </div>

      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{todayStr}</div>
        <div style={{ marginTop: 3, fontSize: "1rem", color: "#666" }}>
          Mini #{puzzleNumberMini} • Full #{puzzleNumber}
        </div>
        <div style={{ marginTop: 3, fontSize: "0.8rem", color: "#666" }}>By HXB</div>
      </div>

      <footer style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
          <a
            className="buy-me-a-coffee"
            href={BUY_ME_A_COFFEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (window.gtag) {
                window.gtag('event', 'buy_coffee_click', {
                  link_url: BUY_ME_A_COFFEE_URL,
                });
              }
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M4 8.2h11.2c.3 0 .5.2.5.5v4.4a4.6 4.6 0 0 1-4.6 4.6H8.6A4.6 4.6 0 0 1 4 13.1V8.7c0-.3.2-.5.5-.5H4z"
              />
              <path
                fill="currentColor"
                d="M15.7 10h1.6a2.4 2.4 0 0 1 0 4.8h-1.6V13h1.2a.8.8 0 0 0 0-1.6h-1.2V10z"
              />
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                d="M7.2 4.2c.4.6.4 1.2 0 1.8-.4.6-.4 1.2 0 1.8M11.2 4.2c.4.6.4 1.2 0 1.8-.4.6-.4 1.2 0 1.8"
              />
            </svg>
            Buy me a coffee
          </a>
        </div>
        <SiteLinks />
        <p style={{ marginTop: '10px', fontSize: "clamp(14px, 2.5vw, 14px)", color: "#666" }}>
          © 2026 Xavier Games
        </p>
      </footer>
    </main>
  );
};

export default StartScreen;
