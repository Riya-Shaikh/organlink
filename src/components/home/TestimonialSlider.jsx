import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
   id: '1',
  title: 'A New Beginning',
  author: 'Anita Sharma',
  content:
    "After being on the transplant list for over two years, I finally received a liver transplant at a hospital in Pune. Thanks to a generous donor family and the OrganLink platform, I am now living a healthy life again. I can spend time with my children and continue working towards my dreams. The support I received during the process was truly life-changing.",
  authorRole: 'Liver Recipient',
  image:
    'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2024-01-15',
  featured: true,
  category: 'recipient',
},
{
  id: '2',
  title: 'The Joy of Giving Life',
  content:
    "Donating my kidney to a stranger in Mumbai was one of the most fulfilling decisions of my life. OrganLink guided me at every step, making the process transparent and safe. Today, knowing that my donation gave someone a second chance fills my heart with joy. We still keep in touch, and seeing her smile makes it all worth it.",
  author: 'Rajesh Kumar',
  authorRole: 'Living Kidney Donor',
  image:
    'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2024-01-10',
  featured: true,
  category: 'donor',
},
{
  id: '3',
  title: 'A Son’s Second Chance',
  content:
    "When my 10-year-old son needed a heart transplant in Delhi, our world fell apart. OrganLink connected us with the right hospital and support groups, and finally, a matching donor. The surgery was a success, and today he is back to school and playing cricket with his friends. We are forever indebted to the donor family who gave us this gift.",
  author: 'Neha Verma',
  authorRole: 'Parent of Heart Recipient',
  image:
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2024-01-05',
  featured: false,
  category: 'family',
},
{
  id: '4',
  title: 'Saving Lives Every Day',
  content:
    "As a transplant surgeon in Chennai, I have witnessed miracles every day. With OrganLink’s advanced donor-recipient matching, we have been able to perform transplants faster and save more lives. The platform also provides tremendous emotional support to families, making the entire journey more humane and dignified.",
  author: 'Dr. Arvind Menon',
  authorRole: 'Transplant Surgeon',
  image:
    'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2024-01-01',
  featured: true,
  category: 'medical',
},
{
  id: '5',
  title: 'Running Towards Dreams Again',
  content:
    "Four years ago, I received a kidney transplant in Bengaluru. Today, I have not only regained my health but also started a local support group for other transplant recipients. I am currently training for a half marathon, something I never thought I could do again. Every day feels like a blessing.",
  author: 'Vikram Singh',
  authorRole: 'Kidney Recipient',
  image:
    'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2023-12-28',
  featured: false,
  category: 'recipient',
},
{
  id: '6',
  title: 'Turning Loss into Hope',
  content:
    "When we lost our daughter in a tragic road accident in Pune, we decided to donate her organs. Through OrganLink, her organs gave life to five people across India. The process was handled with compassion and care, and today we feel at peace knowing that her legacy continues to live on through others.",
  author: 'Ramesh and Sunita Iyer',
  authorRole: 'Donor Family',
  image:
    'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400',
  createdAt: '2023-12-20',
  featured: true,
  category: 'family',
},
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  return (
    <section
      style={{
        padding: "80px 0",
        background: "linear-gradient(to right, #ecfdf5, #eff6ff)",
      }}
    >
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark mb-3">Stories of Hope</h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "720px" }}>
            Hear from donors, recipients, and medical professionals who have
            experienced the life-changing impact of organ donation through
            OrganLink.
          </p>
        </div>

        <div style={{ position: "relative" }}>
          {/* Slider container */}
          <div
            style={{
              overflow: "hidden",
              borderRadius: "20px",
              background: "#fff",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                transition: "transform 0.5s ease-in-out",
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  style={{
                    flex: "0 0 100%",
                    padding: "60px 40px",
                  }}
                >
                  <Row className="align-items-center g-4 justify-content-center">
                    {/* Image */}
                    <Col md="auto" className="text-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        style={{
                          width: "128px",
                          height: "128px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                        }}
                      />
                    </Col>

                    {/* Content */}
                    <Col md>
                      <Quote
                        size={48}
                        color="#059669"
                        style={{ marginBottom: "20px" }}
                      />
                      <blockquote
                        className="fw-medium"
                        style={{
                          fontSize: "1.25rem",
                          lineHeight: "1.75rem",
                          color: "#374151",
                          marginBottom: "20px",
                        }}
                      >
                        “{testimonial.content}”
                      </blockquote>
                      <h5 className="fw-bold text-dark mb-1">
                        {testimonial.name}
                      </h5>
                      <p className="text-success fw-semibold mb-1">
                        {testimonial.role}
                      </p>
                      <p className="text-muted">{testimonial.location}</p>
                    </Col>
                  </Row>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            onClick={goToPrevious}
            variant="light"
            style={{
              position: "absolute",
              left: "20px",
              top: "50%",
              transform: "translateY(-50%)",
              borderRadius: "50%",
              padding: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              zIndex: 10,
            }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} color="#4b5563" />
          </Button>

          <Button
            onClick={goToNext}
            variant="light"
            style={{
              position: "absolute",
              right: "20px",
              top: "50%",
              transform: "translateY(-50%)",
              borderRadius: "50%",
              padding: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              zIndex: 10,
            }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} color="#4b5563" />
          </Button>

          {/* Dots Indicator */}
          <div className="d-flex justify-content-center mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                style={{
                  width: index === currentIndex ? "32px" : "12px",
                  height: "12px",
                  borderRadius: "9999px",
                  margin: "0 6px",
                  border: "none",
                  background:
                    index === currentIndex ? "#059669" : "#d1d5db",
                  transition: "all 0.3s",
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TestimonialSlider;
