function App() {
  return (
    <div style={styles.container}>
      
      {/* Top Section */}
      <div style={styles.hero}>
        <img
          src="https://vitejs.dev/logo.svg"
          alt="logo"
          style={styles.logo}
        />

        <h1 style={styles.title}>Welcome to My React App</h1>

        <p style={styles.subtitle}>
          Build fast modern web apps using React + Vite ⚡
        </p>

        <button style={styles.button}>
          Get Started
        </button>
      </div>

      {/* Cards Section */}
      <div style={styles.cards}>
        
        <div style={styles.card}>
          <h2>Documentation</h2>
          <p>Learn how to build React apps step by step</p>
        </div>

        <div style={styles.card}>
          <h2>Fast Development</h2>
          <p>Vite gives you instant reload and fast builds</p>
        </div>

        <div style={styles.card}>
          <h2>Community</h2>
          <p>Join millions of React developers worldwide</p>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    backgroundColor: "#0f0f0f",
    color: "white",
    minHeight: "100vh",
    textAlign: "center",
    padding: "40px"
  },

  hero: {
    marginBottom: "60px"
  },

  logo: {
    width: "80px",
    marginBottom: "20px"
  },

  title: {
    fontSize: "40px",
    marginBottom: "10px"
  },

  subtitle: {
    fontSize: "18px",
    opacity: 0.7,
    marginBottom: "20px"
  },

  button: {
    padding: "12px 24px",
    fontSize: "16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#646cff",
    color: "white"
  },

  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },

  card: {
    backgroundColor: "#1a1a1a",
    padding: "20px",
    borderRadius: "12px",
    width: "250px"
  }
};

export default App;