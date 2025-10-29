import React from 'react';
import { useParams, Link } from 'react-router-dom';

const serviceDetails = {
  '1': {
    name: 'Web Design & Development',
    mission:
      'We craft custom, fast-loading, and mobile-friendly websites tailored to your business goals. From design to deployment, we ensure every project reflects your brand identity and engages your customers.',
    features: [
      'Responsive and mobile-first design',
      'Built with React, Node.js, and modern frameworks',
      'Custom CMS integration',
      'Maintenance and technical support',
    ],
  },
  '2': {
    name: 'SEO Optimization',
    mission:
      'Our SEO experts use proven strategies to boost your website’s visibility and help you reach the top of search results. We focus on sustainable, white-hat SEO that delivers long-term growth.',
    features: [
      'Keyword research & competitor analysis',
      'On-page and off-page optimization',
      'Technical SEO and performance audits',
      'Monthly analytics and reports',
    ],
  },
  '3': {
    name: 'Digital Marketing',
    mission:
      'Grow your business through effective digital marketing campaigns designed to increase brand awareness and drive conversions.',
    features: [
      'Social media advertising (Facebook, Instagram, LinkedIn)',
      'Email marketing and automation',
      'Content creation and branding',
      'Performance tracking and reporting',
    ],
  },
  '4': {
    name: 'Brand Strategy',
    mission:
      'We help define your brand’s identity, voice, and message to create a lasting impression with your audience.',
    features: [
      'Logo & visual identity design',
      'Brand tone & voice development',
      'Competitor and market positioning',
      'Brand storytelling',
    ],
  },
  '5': {
    name: 'E-Commerce Solutions',
    mission:
      'Launch and scale your online store with our e-commerce solutions. We handle everything from design to payment integration.',
    features: [
      'Custom store design (Shopify, WooCommerce, etc.)',
      'Secure payment gateways',
      'Inventory and order management',
      'Customer experience optimization',
    ],
  },
  '6': {
    name: 'UI/UX Design',
    mission:
      'Our UX designers focus on creating intuitive, beautiful, and efficient interfaces that provide an excellent user experience.',
    features: [
      'User research and wireframing',
      'Interactive prototyping',
      'Accessibility and usability testing',
      'Design system implementation',
    ],
  },
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = serviceDetails[id];

  if (!service)
    return (
      <div className="container mt-5">
        <h2>Service not found</h2>
        <Link to="/services" className="btn btn-primary mt-3">
          Back to Services
        </Link>
      </div>
    );

  return (
    <div className="container mt-5">
      <h1 className="text-primary mb-4 fw-bold">{service.name}</h1>
      <p className="lead mb-4">{service.mission}</p>

      <h3 className="mb-3">Key Features</h3>
      <ul className="list-group list-group-flush mb-4 shadow-sm">
        {service.features.map((feature, index) => (
          <li key={index} className="list-group-item">
            ✅ {feature}
          </li>
        ))}
      </ul>

      <Link to="/contact" className="btn btn-success btn-lg">
        Get a Free Consultation
      </Link>
      <Link to="/services" className="btn btn-outline-secondary ms-3 btn-lg">
        Back to All Services
      </Link>
    </div>
  );
};

export default ServiceDetail;
