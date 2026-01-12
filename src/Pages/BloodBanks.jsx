import "./BloodBanks.css";

const BloodBanks = () => {
  return (
    <section className="banks">
      <div className="banks-wrapper">


        <h2>Blood Banks</h2>

        <input
          type="text"
          placeholder="Search by City"
          className="city-search"
        />

        <div className="bank-list">
          <div className="bank-card">
            <h3>Red Cross Blood Bank</h3>
            <p> Shimla</p>
            <p> 011-123456</p>
          </div>

          <div className="bank-card">
            <h3>City Hospital Blood Bank</h3>
            <p> Dharamshala</p>
            <p> 0120-654321</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BloodBanks;
