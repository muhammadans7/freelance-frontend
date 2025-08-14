import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import Profile from "./pages/Profile";
import Job from "./pages/jobs/Job";
import MyJobs from "./pages/jobs/MyJobs";
import AllJobs from "./pages/jobs/AllJobs";
import UpdateJob from "./pages/jobs/UpdateJob";

export default function App() {

  return (

    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/jobs" element={<Job />} />
        <Route path="/my-jobs" element={<MyJobs />} />
        <Route path="/all-jobs" element={<AllJobs />} />
        <Route path="/jobs/update/:id" element={<UpdateJob />} />
      </Routes>
      
    </Router>
  );
}
