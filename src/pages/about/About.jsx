import "./about.css";

export default function About() {
  return (
    <div className="about-container">

      <h1 className="about-title">About Us</h1>

      <p className="about-text">
        Welcome to our website! We are dedicated to providing high-quality courses, 
        professional learning content, and an interactive learning experience for students.
        Our goal is to make learning easy, accessible, and enjoyable for everyone.
      </p>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To empower students with practical skills and knowledge through 
          modern teaching methods, high-quality content, and real-world projects.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Vision</h2>
        <p>
          To become a leading online learning platform that helps students 
          grow, achieve their goals, and build successful careers.
        </p>
      </div>

    </div>
  );
}
