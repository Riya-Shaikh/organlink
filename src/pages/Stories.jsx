import React, { useState } from 'react';
import { Card, Container, Row, Col, Form, Button, Modal, Badge } from 'react-bootstrap';
import { Heart, Calendar } from 'lucide-react';

function Stories() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

    const stories = [
    {
  id: '1',
  title: 'A New Beginning',
  content:
    "After being on the transplant list for over two years, I finally received a liver transplant at a hospital in Pune. Thanks to a generous donor family and the OrganLink platform, I am now living a healthy life again. I can spend time with my children and continue working towards my dreams. The support I received during the process was truly life-changing.",
  author: 'Anita Sharma',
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

  const categories = [
    { value: 'all', label: 'All Stories' },
    { value: 'donor', label: 'Donor Stories' },
    { value: 'recipient', label: 'Recipient Stories' },
    { value: 'family', label: 'Family Stories' },
    { value: 'medical', label: 'Medical Professional' },
  ];

  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || story.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredStories = filteredStories.filter((story) => story.featured);
  const regularStories = filteredStories.filter((story) => !story.featured);

  return (
    <Container className="pt-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1>Stories of Hope & Healing</h1>
        <p className="text-muted">
          Read inspiring stories from donors, recipients, families, and medical professionals
          who have experienced the life-changing impact of organ donation.
        </p>
      </div>

      {/* Search and Filter */}
      <Form className="mb-4 d-flex gap-2">
        <Form.Control
          type="text"
          placeholder="Search stories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Form.Select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </Form.Select>
      </Form>

      {/* Featured Stories */}
      {featuredStories.length > 0 && (
        <>
          <h2 className="mb-4">Featured Stories</h2>
          <Row className="mb-5">
            {featuredStories.map((story) => (
              <Col key={story.id} md={6} className="mb-4">
                <Card onClick={() => setSelectedStory(story)} className="h-100 cursor-pointer">
                  <Card.Img variant="top" src={story.image} />
                  <Card.Body>
                    <Badge bg="success" className="mb-2">Featured</Badge>
                    <Card.Title>{story.title}</Card.Title>
                    <Card.Text className="text-truncate">{story.content}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div>
                        <small className="text-muted">{story.author} - {story.authorRole}</small>
                      </div>
                      <div className="d-flex align-items-center text-muted">
                        <Calendar size={16} className="me-1" />
                        <small>{new Date(story.createdAt).toLocaleDateString()}</small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {/* All Stories */}
      <h2 className="mb-4">All Stories</h2>
      <Row>
        {regularStories.map((story) => (
          <Col key={story.id} md={4} className="mb-4">
            <Card onClick={() => setSelectedStory(story)} className="h-100 cursor-pointer">
              <Card.Img variant="top" src={story.image} />
              <Card.Body>
                <Card.Title>{story.title}</Card.Title>
                <Card.Text className="text-truncate">{story.content}</Card.Text>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div>
                    <small className="text-muted">{story.author}</small>
                  </div>
                  <div className="d-flex align-items-center text-muted">
                    <Calendar size={14} className="me-1" />
                    <small>{new Date(story.createdAt).toLocaleDateString()}</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Story Modal */}
      <Modal
        show={!!selectedStory}
        onHide={() => setSelectedStory(null)}
        size="lg"
        centered
      >
        {selectedStory && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedStory.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img src={selectedStory.image} alt={selectedStory.author} className="w-100 mb-3" />
              <p><strong>{selectedStory.author}</strong> - {selectedStory.authorRole}</p>
              <p>{selectedStory.content}</p>
            </Modal.Body>
            <Modal.Footer className="d-flex justify-content-between">
              <div className="d-flex align-items-center">
                <Heart size={16} className="me-2 text-danger" />
                <small>Thank you for sharing your story</small>
              </div>
              <Button variant="success" onClick={() => setSelectedStory(null)}>Close</Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
}

export default Stories;
