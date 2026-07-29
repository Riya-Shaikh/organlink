import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Container } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

// Components
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import ProtectedRoute from "./components/common/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import BecomeDonor from "./pages/BecomeDonor";
import Stories from "./pages/Stories";
import Directory from "./pages/Directory";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard";
import FindMatch from './pages/FindMatch';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="d-flex flex-column min-vh-100 bg-light">
          <Navbar />
          <Container as="main" className="flex-grow-1 mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/become-a-donor" element={<BecomeDonor />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/search" element={<FindMatch />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Container>
          <Footer />
          <ScrollToTop />
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;
