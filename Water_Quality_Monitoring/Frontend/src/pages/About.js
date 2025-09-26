import '@fortawesome/fontawesome-free/css/all.min.css';
import React from 'react';

const styles = {
  page: {
    backgroundColor: '#f0f2f5', // Light background for the page
    padding: '20px',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '900px',
    margin: '20px auto', // Decreased margin from top
    padding: '30px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#333',
    textAlign: 'center',
  },
  content: {
    fontSize: '18px',
    lineHeight: '1.8',
    color: '#555',
    marginBottom: '40px',
  },
  developerContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'nowrap',
    marginTop: '60px', // Increased margin between About Us and Our Team
  },
  developerCard: {
    textAlign: 'center',
    margin: '20px',
    padding: '20px',
    borderRadius: '10px',
    transition: 'background-color 0.3s, color 0.3s',
  },
  developerCardHover: {
    backgroundColor: '#333',
    color: '#fff',
  },
  developerImage: {
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    marginBottom: '15px',
    transition: 'transform 0.3s',
  },
  developerImageHover: {
    transform: 'scale(1.1)',
  },
  developerName: {
    fontSize: '21px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  developerDescription: {
    fontSize: '16px',
    marginBottom: '15px',
  },
  socialMediaLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  socialMediaIcon: {
    fontSize: '24px',
    transition: 'color 0.3s',
  },
  socialMediaIconHover: {
    color: '#fff',
  },
};

const developers = [
  {
    name: 'Harshad Shinde',
    image: 'images/Harshad.png', // Corrected path to actual image
    description: 'Student at KLE Technological University',
    socialMedia: {
      linkedin: '',
      github: '',
    },
  },
  
];

function About() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>About Us</h1>
        <div style={styles.content}>
         <section class="wqm-intro">
  <p>
    💧 <strong>Welcome to the Water Quality Management (WQM) Platform!</strong>  
    Our mission is simple yet vital: to spread awareness about the importance of clean water and inspire sustainable practices for managing our most precious resource.
  </p>

  <p>
    🌍 At <strong>WQM</strong>, we believe that <em>clean water is not a privilege—it’s a fundamental human right</em>.  
    That’s why we work tirelessly to ensure communities everywhere have access to safe drinking water and proper sanitation facilities.
  </p>

  <p>
    📊 Our platform equips you with knowledge about <strong>water quality</strong>, common <strong>pollutants</strong>, and practical ways to protect our rivers, lakes, and groundwater.  
    We proudly align with <strong>United Nations Sustainable Development Goal 6 (SDG 6)</strong>: <em>“Ensure availability and sustainable management of water and sanitation for all.”</em>
  </p>

  <p>
    📝 Have a concern about your local water supply? <strong>We’re here to listen.</strong>  
    Submit a complaint through our platform, and together we’ll address issues quickly and effectively. 💪
  </p>

  <p class="highlight">
    🌱 Thank you for joining us on this journey. Every drop matters, and with your help, we can make clean water a reality for all.  
  
  </p>
</section>

        </div>
        &nbsp;
        &nbsp;
        <h2 style={styles.title}>Our Team</h2>
        <div style={styles.developerContainer}>
          {developers.map((developer, index) => (
            <div
              key={index}
              style={styles.developerCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = styles.developerCardHover.backgroundColor;
                e.currentTarget.style.color = styles.developerCardHover.color;
                e.currentTarget.querySelector('img').style.transform = styles.developerImageHover.transform;
                const icons = e.currentTarget.querySelectorAll('i');
                icons.forEach(icon => icon.style.color = styles.socialMediaIconHover.color);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '';
                e.currentTarget.style.color = '';
                e.currentTarget.querySelector('img').style.transform = '';
                const icons = e.currentTarget.querySelectorAll('i');
                icons.forEach(icon => icon.style.color = '');
              }}
            >
              <img
                src={developer.image}
                alt={developer.name}
                style={styles.developerImage}
              />
              <div style={styles.developerName}>{developer.name}</div>
              <div style={styles.developerDescription}>{developer.description}</div>
              <div style={styles.socialMediaLinks}>
                <a href={developer.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin" style={styles.socialMediaIcon}></i>
                </a>
                <a href={developer.socialMedia.github} target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github" style={styles.socialMediaIcon}></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
