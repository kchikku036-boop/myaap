import "./BecomeDonor.css";

const BecomeDonor = () => {
  return (
    <section className="donor">
      <div className="donor-wrapper">
        <h2>Become a Donor</h2>
        <p className="donor-text">
          Register yourself as a blood donor and help save lives.
        </p>

        <form className="donor-form">
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="City" required />

          <select required>
            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input type="tel" placeholder="Phone Number" required />
          <button type="submit">Register as Donor</button>
        </form>
      </div>
    </section>
  );
};

export default BecomeDonor;
