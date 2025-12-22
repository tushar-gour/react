import "./Home.css";

function Home() {
  return (
    <div className="page-container">
      <h1>Welcome Home</h1>
      <p>This is the home page of our simple website.</p>
      <div className="content">
        <h2>About This Site</h2>
        <p>
          This is a simple multi-page website built with React and Vite. Use the
          navigation menu above to explore different pages.
        </p>
        <ul>
          <li>Fast development with Vite</li>
          <li>Modern React features</li>
          <li>Smooth routing with React Router</li>
          <li>Clean and responsive design</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
