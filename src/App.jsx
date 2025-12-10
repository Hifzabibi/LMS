import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Login from "./Components/Login/login";

import Home from "./pages/home/home";
import About from "./pages/about/about";

import CoursesPage from "./pages/Coursespage/Courses";
import CourseDetail from "./pages/coursedetail/CourseDetail";
import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/courses" element={<CoursesPage />} />

        <Route path="/coursedetail/:id" element={<CourseDetail />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="*" element={<h1 style={{ textAlign: "center" }}>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
