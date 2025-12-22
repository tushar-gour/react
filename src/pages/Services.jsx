import "./Services.css";

function Services() {
  return (
    <div className="page-container">
      <h1>Our Services</h1>
      <p>Discover what we offer to make your experience better.</p>
      <div className="content">
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🚀</div>
            <h3>Fast Development</h3>
            <p>
              Lightning-fast build times and instant hot module replacement for
              the best development experience.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>
              Beautiful layouts that work seamlessly across all devices, from
              mobile phones to desktop screens.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Optimized Performance</h3>
            <p>
              Production builds are optimized for speed and efficiency, ensuring
              the best user experience.
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3>Modern UI</h3>
            <p>
              Clean, intuitive interfaces built with the latest design
              principles and best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
