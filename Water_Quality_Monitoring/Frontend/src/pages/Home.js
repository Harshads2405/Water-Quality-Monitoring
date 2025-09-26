import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const styles = {
  pageContent: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '88vh',
    background: `
      linear-gradient(135deg, rgba(0,123,255,0.5), rgba(0,0,0,0.7)),
      url(https://wallpapercave.com/wp/5Oi2ZbZ.jpg) center/cover no-repeat
    `,
    animation: 'backgroundMove 15s ease infinite',
  },
  contentContainer: {
    textAlign: 'center',
    color: '#fff',
    maxWidth: '700px',
    padding: '50px',
    background: 'rgba(255, 255, 255, 0.05)', // glassmorphism
    backdropFilter: 'blur(12px)',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
    transform: 'translateY(20px)',
    opacity: 0,
    transition: 'all 0.8s ease-out',
  },
  contentContainerVisible: {
    transform: 'translateY(0)',
    opacity: 1,
  },
  welcomeText: {
    fontSize: '42px',
    fontWeight: '800',
    marginBottom: '25px',
    letterSpacing: '1px',
    transition: 'color 0.4s ease, transform 0.4s ease',
    color: '#00d4ff',
    textShadow: '0 0 15px rgba(0, 212, 255, 0.6)',
  },
  infoText: {
    fontSize: '20px',
    lineHeight: '1.7',
    marginBottom: '35px',
    color: '#e0f7fa',
  },
  buttonsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '25px',
  },
  button: {
    padding: '14px 28px',
    fontSize: '17px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    background: 'linear-gradient(135deg, #00d4ff, #007bff)',
    color: '#fff',
    borderRadius: '30px',
    boxShadow: '0 6px 15px rgba(0, 212, 255, 0.3)',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
  },
  buttonHover: {
    background: 'linear-gradient(135deg, #007bff, #00d4ff)',
    transform: 'translateY(-3px) scale(1.05)',
    boxShadow: '0 8px 20px rgba(0, 212, 255, 0.6)',
  },
  sliderContainer: {
    marginTop: '45px',
  },
  slide: {
    padding: '25px',
    background: 'rgba(0, 0, 0, 0.6)',
    borderRadius: '15px',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: '500',
    color: '#00e5ff',
    transition: 'transform 0.3s ease',
  },
};


function Home() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  const tips = [
    "Repair dripping taps and leaking pipes promptly to save water and prevent damage.",
    "Use certified water filters to remove harmful contaminants effectively.",
    "Store drinking water in clean, sealed containers away from chemicals and sunlight.",
    "Regularly check local water quality reports and stay informed about advisories.",
    "Boil or treat water before consumption to eliminate harmful bacteria and pathogens.",
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };


  return (
    <div style={styles.pageContent}>
      <div
        style={{
          ...styles.contentContainer,
          ...(showContent ? styles.contentContainerVisible : {}),
        }}
      >
        <h1
          style={styles.welcomeText}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#0056b3')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#007bff')}
        >
          Water Quality Monitoring
        </h1>
        <p style={styles.infoText}>
          "Join us in making a real impact! Whether you want to report a water leak or discover smart ways to conserve water, our platform empowers you with the tools and knowledge to take meaningful action."
        </p>
        <div style={styles.buttonsContainer}>
          <Link to="/complaint" style={{ textDecoration: 'none' }}>
            <button
              style={styles.button}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor;
                e.currentTarget.style.transform = styles.buttonHover.transform;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = styles.button.backgroundColor;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Make a Complaint
            </button>
          </Link>
        </div>
        <div style={styles.sliderContainer}>
          <Slider {...settings}>
            {tips.map((tip, index) => (
              <div key={index} style={{ ...styles.slide, color: '#fff' }}>
                {tip}
              </div>
            ))}
          </Slider>

        </div>
      </div>
    </div>
  );
}

export default Home;
