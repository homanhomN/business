import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => (
  <div className="card mb-4 shadow-sm">
    <div className="card-body">
      <h5 className="card-title">{service.name}</h5>
      <p className="card-text">{service.short}</p>
      <Link to={`/services/${service.id}`} className="btn btn-primary">Read More</Link>
    </div>
  </div>
);

export default ServiceCard;
