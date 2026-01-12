import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

import Home from "./Pages/Home";
import FindBlood from "./Pages/FindBlood";
import BecomeDonor from "./Pages/BecomeDonor";
import BloodBanks from "./Pages/BloodBanks";
import Contact from "./Pages/Contact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/find-blood" element={<FindBlood />} />
            <Route path="/become-donor" element={<BecomeDonor />} />
            <Route path="/blood-banks" element={<BloodBanks />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
