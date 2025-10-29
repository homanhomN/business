import React from 'react';

const About = () => (
  <div className="container mt-5">
    <h1 className="text-center mb-4 text-primary fw-bold">About Us</h1>

    <p className="lead text-center mb-5">
      <strong>BusinessSite</strong> is a trusted web development and digital marketing
      agency committed to helping businesses thrive in the digital era.
    </p>

    {/* Who We Are */}
    <section className="mb-5">
      <h2 className="mb-3">Who We Are</h2>
      <p>
        Founded by a passionate team of developers, designers, and marketing experts,
        <strong> BusinessSite </strong> has worked with clients across various industries —
        from startups and small businesses to large enterprises.  
        We specialize in creating responsive, user-friendly, and innovative digital
        experiences that deliver real business results.
      </p>
    </section>

    {/* Our Mission */}
    <section className="mb-5">
      <h2 className="mb-3">Our Mission</h2>
      <p>
        Our mission is to empower businesses through technology and creativity.
        We believe that every brand deserves to stand out and reach its full potential online.
        That’s why we design and build tailored solutions that align perfectly
        with our clients’ goals, values, and target audience.
      </p>
    </section>

    {/* What We Do */}
    <section className="mb-5">
      <h2 className="mb-3">What We Do</h2>
      <ul className="list-group list-group-flush shadow-sm">
        <li className="list-group-item">🌐 Custom Website & Web App Development</li>
        <li className="list-group-item">📱 Mobile-Friendly & Responsive Design</li>
        <li className="list-group-item">🚀 Digital Marketing & SEO Optimization</li>
        <li className="list-group-item">📊 Branding, Strategy, and Business Consulting</li>
        <li className="list-group-item">💬 Ongoing Support & Maintenance</li>
      </ul>
    </section>

    {/* Our Values */}
    <section className="mb-5">
      <h2 className="mb-3">Our Values</h2>
      <p>
        At BusinessSite, we focus on three core values:
      </p>
      <div className="row text-center">
        <div className="col-md-4 mb-3">
          <div className="p-3 border rounded shadow-sm h-100">
            <h5>Innovation</h5>
            <p>We embrace new ideas and cutting-edge technology to stay ahead of trends.</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="p-3 border rounded shadow-sm h-100">
            <h5>Integrity</h5>
            <p>We build trust through transparency, honesty, and a client-first mindset.</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="p-3 border rounded shadow-sm h-100">
            <h5>Excellence</h5>
            <p>We strive for perfection in every detail of design, code, and communication.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Call to Action */}
    <section className="my-5 p-4 bg-light rounded text-center shadow-sm">
      <h2>Let’s Build Something Great Together</h2>
      <p className="mb-4">
        Whether you’re a startup looking to launch your first website or a business aiming
        to grow your digital presence — <strong>BusinessSite</strong> is here to help.
      </p>
      <a href="/contact" className="btn btn-primary btn-lg">
        Contact Us
      </a>
    </section>
  </div>
);

export default About;
