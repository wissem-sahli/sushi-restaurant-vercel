import './About.css';

export default function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <div className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, our sushi restaurant brings authentic Japanese cuisine
            to your table. Our master chefs combine traditional techniques with
            innovative flavors to create unique dining experiences.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Our Philosophy</h2>
          <p>
            We believe in using only the freshest ingredients, sourced daily from
            local markets and trusted suppliers. Every dish is crafted with care
            and attention to detail, ensuring an exceptional dining experience.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Our Team</h2>
          <p>
            Our team of experienced chefs and dedicated staff work together to
            provide you with outstanding service and delicious food. We take pride
            in creating memorable dining experiences for our guests.
          </p>
        </div>
      </div>
    </div>
  );
}