import HeroSection from "../components/HeroSection";

const Home = () => {
  return (
    <div className="container">
      <HeroSection />

      <section className="about-section">
        <h2>About Me</h2>
        <p>
          I am a passionate frontend developer focused on building
          immersive and performance-optimized web experiences.
          My goal is to combine clean code with beautiful UI.
        </p>
      </section>

      <section className="skills-section">
        <h2>Core Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">React.js</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">UI/UX Design</div>
          <div className="skill-card">Responsive Design</div>
        </div>
      </section>
    </div>
  );
};

export default Home;