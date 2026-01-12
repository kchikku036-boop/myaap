import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-wrapper">
        <h2>Contact Us</h2>
        <p className="contact-text">
          Need blood urgently or have any questions? Get in touch with us.
        </p>

        <div className="contact-box">
          <div className="contact-info">
            <p><b>Phone:</b> +91 98765 43210</p>
            <p><b> Email:</b> bloodfinder@gmail.com</p>
            <p><b> Address:</b> New Delhi, India</p>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="4" required />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
