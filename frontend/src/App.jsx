import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Hero from "./Hero";
import LeadForm from "./LeadForm";
import Footer from "./Footer";
import AdminDashboard from "./AdminDashboard";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="form-section" id="features">
          <LeadForm />
        </section>
      </main>

      <Footer />
    </>
  );
}

function Admin() {
  return (
    <div style={{ padding: "30px" }}>
      <AdminDashboard />
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
}

export default App;