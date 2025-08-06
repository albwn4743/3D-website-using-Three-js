import React, { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="App">
      <nav className="navbar">
        <div className="logo">My 3D Site</div>
        <div className="hamburger" onClick={toggleMenu}>
          ☰
        </div>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          </li>
          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </li>
        </ul>
      </nav>
<div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
  <spline-viewer
    url="https://prod.spline.design/Vl3OdvYq9iNlxg6I/scene.splinecode"
    style={{ width: '100%', height: '100%', border: 'none' }}
  ></spline-viewer>
</div>



      <section id="about" className="about-section">
        <h2>About This Project</h2>
        <p>
          This 3D interactive webpage is powered by Spline and React. It showcases modern UI design, 
          responsive navigation, and immersive visuals that adapt to any screen.
        </p>
        <p>
          You can explore more 3D models or customize this site for your own portfolio or creative project.
        </p>
      </section>
    </div>
  );
}

export default App;
