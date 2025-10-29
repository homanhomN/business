import React from 'react';

const Contact = () => (
  <div className="container mt-5">
    <h1 className="mb-4 text-center text-primary">Contact Us</h1>
    <form>
      {/* Email */}
      <div className="mb-3">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
          placeholder="Enter your email"
        />
        <div id="emailHelp" className="form-text">
          We'll never share your email with anyone else.
        </div>
      </div>

      {/* Password */}
      <div className="mb-3">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
          placeholder="Enter your password"
        />
      </div>

      {/* Message */}
      <div className="mb-3">
        <label htmlFor="message" className="form-label">
          Your Message
        </label>
        <textarea
          className="form-control"
          id="message"
          rows="4"
          placeholder="Write your message here..."
        ></textarea>
      </div>

      {/* Checkbox */}
      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          id="exampleCheck1"
        />
        <label className="form-check-label" htmlFor="exampleCheck1">
          Subscribe to our newsletter
        </label>
      </div>

      {/* Submit */}
      <button type="submit" className="btn btn-primary w-100">
        Submit
      </button>
    </form>
  </div>
);

export default Contact;
