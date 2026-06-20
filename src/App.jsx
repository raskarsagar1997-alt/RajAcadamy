import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Courses from "./Pages/Courses";
import Teachers from "./Pages/Teachers";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import AdmissionPage from "./pages/AdmissionPage";
import Counselling from "./Pages/Counselling";
import DemoClass from "./pages/DemoClass";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/teachers" element={<Teachers />} />

        <Route path="/gallery" element={<Gallery />} />

        <Route path="/contact" element={<Contact />} />
<Route path="/admission" element={<AdmissionPage />} />
<Route path="/democlass" element={<DemoClass />} />
<Route path="/counselling" element={<Counselling />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;