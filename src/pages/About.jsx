import "./About.css";

function About() {
  return (
    <div className="page-container">
      <h1>About Us</h1>
      <p>Learn more about our website and what we do.</p>
      <div className="content">
        <h2>Our Story</h2>
        <p>
          We are a demo website created to showcase React and Vite capabilities.
          This project demonstrates modern web development practices and clean
          code structure.
        </p>
        <h3>Our Mission</h3>
        <p>
          To provide a simple, elegant example of a multi-page React application
          that developers can learn from and build upon.
        </p>
        <div className="team-info">
          <h3>Technologies Used</h3>
          <div className="tech-grid">
            <div className="tech-item">⚛️ React 18</div>
            <div className="tech-item">⚡ Vite</div>
            <div className="tech-item">🛣️ React Router</div>
            <div className="tech-item">🎨 Modern CSS</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
