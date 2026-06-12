import { useState } from 'react';
import './App.css';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <nav className="navbar">
        <span className="navbar-title">My App</span>
        <ul className="navbar-links">
          <li>
            <a className="navbar-link" href="https://react.dev/learn" target="_blank" rel="noreferrer">
              Docs
            </a>
          </li>
          <li>
            <a className="navbar-link" href="https://discord.gg/reactjs" target="_blank" rel="noreferrer">
              Community
            </a>
          </li>
          <li>
            <a className="navbar-link" href="https://github.com/reactjs" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </nav>

      <div id="center">
        {/* Layered isometric hero graphic */}
        <div className="hero">
          <img className="base" src={heroImg} alt="Isometric Base" />
          <img className="framework" src={reactLogo} alt="React logo" />
          <img className="vite" src={viteLogo} alt="Vite logo" />
        </div>

        {/* Title and Badge */}
        <h1>Start React</h1>

        <p>
          Welcome to React! Edit <code>src/App.jsx</code> to see your changes live.
        </p>

        {/* Counter Button demonstrating React useState */}
        <button className="counter" onClick={() => setCount(count + 1)}>
          Try useState: {count} clicks
        </button>
      </div>

      {/* Bottom section (Grid cards) */}
      <div id="next-steps" className="ticks">
        {/* Core Learning Card */}
        <div id="docs">
          <svg className="icon" viewBox="0 0 21 20">
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2>Core Learning</h2>
          <p>Master components, props, and hooks</p>

          <ul>
            <li>
              <a href="https://react.dev/learn" target="_blank" rel="noreferrer">
                <img className="logo" src={reactLogo} alt="React Logo" />
                React Docs
              </a>
            </li>
            <li>
              <a href="https://react.dev/reference/react/hooks" target="_blank" rel="noreferrer">
                <img className="logo" src={reactLogo} alt="React Logo" />
                Learn Hooks
              </a>
            </li>
          </ul>
        </div>

        {/* Community & Templates Card */}
        <div>
          <svg className="icon" viewBox="0 0 20 20">
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2>Community & Templates</h2>
          <p>Find starter code and ask questions</p>

          <ul>
            <li>
              <a href="https://github.com/reactjs" target="_blank" rel="noreferrer">
                <svg className="button-icon" viewBox="0 0 19 19">
                  <use href="/icons.svg#github-icon" />
                </svg>
                GitHub Templates
              </a>
            </li>
            <li>
              <a href="https://discord.gg/reactjs" target="_blank" rel="noreferrer">
                <svg className="button-icon" viewBox="0 0 20 19">
                  <use href="/icons.svg#discord-icon" />
                </svg>
                React Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/reactjs" target="_blank" rel="noreferrer">
                <svg className="button-icon" viewBox="0 0 19 19">
                  <use href="/icons.svg#x-icon" />
                </svg>
                React News
              </a>
            </li>
            <li>
              <a href="https://bsky.app/search?q=reactjs" target="_blank" rel="noreferrer">
                <svg className="button-icon" viewBox="0 0 16 17">
                  <use href="/icons.svg#bluesky-icon" />
                </svg>
                Bluesky Feed
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Spacer block at the bottom */}
      <div id="spacer"></div>
    </>
  );
}

export default App;