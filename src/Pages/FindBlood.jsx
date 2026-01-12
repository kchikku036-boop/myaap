import "./FindBlood.css";

const FindBlood = () => {
  return (
    <section className="findblood">
      <div className="findblood-wrapper">
        <h2>Find Blood Donor</h2>

        <div className="search-box">
          <select>
            <option>Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input type="text" placeholder="Enter City" />
        </div>

        <div className="donor-list">
          <div className="donor-card">
            <h3>A+ Donor</h3>
            <p>📍 Tanda</p>
            <p>📞 9876543210</p>
          </div>

          <div className="donor-card">
            <h3>B+ Donor</h3>
            <p>📍 City care</p>
            <p>📞 9876543211</p>
          </div>
        </div>
         <div className="donor-card">
            <h3>o+ Donor</h3>
            <p>📍 Chandighar</p>
            <p>📞 9876543211</p>
          </div>
          <div className="donor-card">
            <h3>AB  + Donor</h3>
            <p>📍 PGI chandighar</p>
            <p>📞 9876543211</p>
          </div>

      </div>
    </section>
  );
};

export default FindBlood;
