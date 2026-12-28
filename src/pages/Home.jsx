import React from 'react';
import { Container } from 'react-bootstrap';
import HeroSection from '../components/home/HeroSection';
import HowItWorks from '../components/home/HowItWorks';
import TestimonialSlider from '../components/home/TestimonialSlider';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-light py-5">
        <Container>
          <HeroSection />
        </Container>
      </section>

      {/* How It Works Section */}
      <section className="py-5">
        <Container>
          <HowItWorks />
        </Container>
      </section>

      {/* Testimonial Slider Section */}
      <section className="bg-light py-5">
        <Container>
          <TestimonialSlider />
        </Container>
      </section>
    </div>
  );
}

export default Home;
