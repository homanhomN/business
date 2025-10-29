import React from 'react';
import ServiceCard from '../components/ServiceCard';

const servicesData = [
  {
    id: '1',
    name: 'Web Design & Development',
    short: 'Modern, responsive, and high-performing websites.',
    icon: '🌐',
  },
  {
    id: '2',
    name: 'SEO Optimization',
    short: 'Enhance visibility and rank higher on Google.',
    icon: '🚀',
  },
  {
    id: '3',
    name: 'Digital Marketing',
    short: 'Targeted online marketing campaigns that deliver results.',
    icon: '📈',
  },
  {
    id: '4',
    name: 'Brand Strategy',
    short: 'Build a strong, recognizable brand identity.',
    icon: '💡',
  },
  {
    id: '5',
    name: 'E-Commerce Solutions',
    short: 'Launch and manage your online store with ease.',
    icon: '🛒',
  },
  {
    id: '6',
    name: 'UI/UX Design',
    short: 'User-centered design for a better customer experience.',
    icon: '🎨',
  },
];

const Services = () => (
  <div className="container mt-5">
    <h1 className="text-center mb-4 text-primary fw-bold">Our Services</h1>
    <p className="lead text-center mb-5">
      We offer a wide range of services designed to help your business grow,
      connect with your audience, and succeed in the digital world.
    </p>

    <div className="row">
      {servicesData.map((service) => (
        <div key={service.id} className="col-md-4 mb-4">
          <ServiceCard service={service} />
        </div>
      ))}
    </div>
  </div>
);

export default Services;
