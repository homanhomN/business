import React from 'react';

const Home = () => (
  <div className="container text-center mt-5">
    <h1 className="mb-4 display-5 fw-bold text-primary">
      Welcome to BusinessSite
    </h1>
    <p className="lead mb-5">
      We provide modern and professional business solutions to help your company grow, 
      reach more customers, and stand out online.
    </p>

    {/* About Section */}
    <section className="mb-5">
      <h2 className="mb-3">About Us</h2>
      <p>
        At <strong>BusinessSite</strong>, we specialize in digital transformation, 
        marketing strategies, and custom software solutions. 
        Our mission is to empower small and large businesses with tools that 
        make online growth easier, faster, and more effective.
      </p>
    </section>

    {/* Services Section */}
    <section className="mb-5">
      <h2 className="mb-3">Our Services</h2>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Web Development</h5>
              <p className="card-text">
                Create stunning, responsive, and fast websites using the latest 
                technologies like React, Node.js, and Bootstrap.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Digital Marketing</h5>
              <p className="card-text">
                Boost your brand visibility and reach new audiences through SEO, 
                social media, and data-driven marketing strategies.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Business Consulting</h5>
              <p className="card-text">
                Get expert advice on growing your business, improving workflow, 
                and increasing profitability through smart solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="my-5 p-4 bg-light rounded shadow-sm">
      <h2>Ready to Grow Your Business?</h2>
      <p className="mb-4">
        Partner with us today and take the first step toward success in the digital world.
      </p>
      <a href="/contact" className="btn btn-primary btn-lg">
        Contact Us
      </a>
    </section>
  </div>
);

export default Home;
