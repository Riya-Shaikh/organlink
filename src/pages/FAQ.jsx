import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Heart, Users, Shield, HelpCircle } from 'lucide-react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Accordion, Badge } from 'react-bootstrap';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

const faqData = [
  {
    id: '1',
    question: 'Who can become an organ donor?',
    answer: 'Almost anyone can become an organ donor regardless of age, race, or medical history. Medical professionals will determine at the time of death which organs and tissues are suitable for transplantation. Even people with certain medical conditions may be able to donate some organs or tissues.',
    category: 'donation'
  },
  {
    id: '2',
    question: 'What organs and tissues can be donated?',
    answer: 'Organs that can be donated include heart, kidneys, liver, lungs, pancreas, and intestines. Tissues that can be donated include corneas, skin, bone, heart valves, tendons, and cartilage. One donor can save up to 8 lives through organ donation and enhance the lives of up to 75 people through tissue donation.',
    category: 'donation'
  },
  {
    id: '3',
    question: 'How does the organ matching process work?',
    answer: 'Organ matching is based on several factors including blood type compatibility, tissue type (HLA typing), organ size, medical urgency of the recipient, time on the waiting list, and geographic location. Our advanced algorithms ensure the best possible matches while maintaining fairness and medical compatibility.',
    category: 'matching'
  },
  {
    id: '4',
    question: 'Is there an age limit for organ donation?',
    answer: 'There is no specific age limit for organ donation. People in their 70s and 80s have successfully donated organs. The medical team evaluates each potential donor individually to determine which organs and tissues are suitable for transplantation based on their condition, not their age.',
    category: 'donation'
  },
  {
    id: '5',
    question: 'Will organ donation affect funeral arrangements?',
    answer: 'Organ and tissue donation does not interfere with funeral arrangements or prevent open-casket services. The surgical procedures are performed with the same care and respect as any other surgery, and the body is treated with dignity throughout the process.',
    category: 'process'
  },
  {
    id: '6',
    question: 'How long is the waiting list for organ transplants?',
    answer: 'Waiting times vary significantly depending on the organ needed, blood type, body size, and medical urgency. Some patients may wait days while others may wait several years. Kidneys typically have the longest wait times, while hearts and livers may be available more quickly for critically ill patients.',
    category: 'recipients'
  },
  {
    id: '7',
    question: 'Can living people donate organs?',
    answer: 'Yes, living donation is possible for certain organs. Living donors can donate one kidney, a portion of their liver, a portion of their lung, or a portion of their pancreas. Living donation often provides better outcomes for recipients and reduces waiting times.',
    category: 'donation'
  },
  {
    id: '8',
    question: 'What are the costs associated with organ donation?',
    answer: 'There are no costs to the donor or their family for organ donation. All expenses related to the donation process are covered by the organ procurement organization or the recipient\'s insurance. Donors and their families are never charged for donation-related expenses.',
    category: 'process'
  },
  {
    id: '9',
    question: 'How is my privacy protected in the donation process?',
    answer: 'We maintain strict confidentiality throughout the donation and transplantation process. Personal information is protected according to HIPAA regulations and our privacy policies. Communication between donor families and recipients is facilitated through our organization to protect everyone\'s privacy.',
    category: 'privacy'
  },
  {
    id: '10',
    question: 'Can I specify which organs I want to donate?',
    answer: 'Yes, you can specify which organs and tissues you wish to donate when you register. You have complete control over your donation preferences and can update them at any time through your donor profile.',
    category: 'donation'
  },
  {
    id: '11',
    question: 'What happens if I change my mind about being a donor?',
    answer: 'You can change your mind about organ donation at any time. Simply update your donor registration status through our platform or your state\'s donor registry. Your current wishes will always be respected.',
    category: 'process'
  },
  {
    id: '12',
    question: 'How do I know if I\'m compatible with someone who needs an organ?',
    answer: 'Compatibility is determined through medical testing including blood type, tissue typing (HLA), and crossmatching. Our medical team handles all compatibility testing and will contact you if you\'re identified as a potential match for someone in need.',
    category: 'matching'
  }
];

  const categories = [
    { value: 'all', label: 'All Categories', icon: HelpCircle },
    { value: 'donation', label: 'Organ Donation', icon: Heart },
    { value: 'matching', label: 'Matching Process', icon: Users },
    { value: 'recipients', label: 'Recipients', icon: Users },
    { value: 'process', label: 'Process & Procedures', icon: Shield },
    { value: 'privacy', label: 'Privacy & Legal', icon: Shield }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-5 bg-light min-vh-100">
      {/* Hero Section */}
      <section className="py-5 text-center bg-info-subtle">
        <Container>
          <h1 className="display-5 fw-bold mb-3">Frequently Asked Questions</h1>
          <p className="lead text-muted">
            Find answers to common questions about organ donation, the matching process, and how OrganLink works to save lives.
          </p>
        </Container>
      </section>

      {/* Search and Categories */}
      <section className="py-4">
        <Container>
          {/* Search Bar */}
          <Card className="mb-4 p-3 shadow-sm">
            <InputGroup>
              <InputGroup.Text><Search size={16} /></InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </InputGroup>
          </Card>

          {/* Category Filter */}
          <div className="mb-4">
            <div className="d-flex flex-wrap gap-2">
              {categories.map(category => {
                const IconComponent = category.icon;
                const isActive = selectedCategory === category.value;
                return (
                  <Button
                    key={category.value}
                    variant={isActive ? 'success' : 'outline-secondary'}
                    onClick={() => setSelectedCategory(category.value)}
                    className="d-flex align-items-center gap-1"
                  >
                    <IconComponent size={16} />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* FAQ Accordion */}
          {filteredFAQs.length > 0 ? (
            <Accordion alwaysOpen>
              {filteredFAQs.map((faq, idx) => (
                <Accordion.Item eventKey={faq.id} key={faq.id}>
                  <Accordion.Header>{faq.question}</Accordion.Header>
                  <Accordion.Body>{faq.answer}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-5">
              <div className="mb-3">
                <Search size={48} className="text-secondary" />
              </div>
              <h4 className="fw-bold">No Questions Found</h4>
              <p className="text-muted">
                Try adjusting your search terms or browse different categories.
              </p>
            </div>
          )}

          {/* Contact Section */}
          <Card className="mt-5 p-4 text-center bg-info-subtle">
            <h3 className="fw-bold mb-3">Still Have Questions?</h3>
            <p className="text-muted mb-4">
              Our support team is here to help you with any additional questions about organ donation.
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
              <Button variant="success" className="flex-fill">Contact Support</Button>
              <Button variant="outline-secondary" className="flex-fill">Schedule a Call</Button>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
};

export default FAQ;
