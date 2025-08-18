import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import Profile from "./pages/Profile";
import Job from "./pages/jobs/Job";
import MyJobs from "./pages/jobs/MyJobs";
import AllJobs from "./pages/jobs/AllJobs";
import JobDetails from "./pages/jobs/JobDetails";
import UpdateJob from "./pages/jobs/UpdateJob";
import MyGigs from "./pages/gigs/MyGigs";
import AddGig from "./pages/gigs/AddGig";
import EditGig from "./pages/gigs/EditGig";
import AllGigs from "./pages/gigs/AllGigs";
import GigDetails from "./pages/gigs/GigDetails";
import FreelancerDetails from "./pages/freelancers/FreelancerDetails";
import AllFreelancers from "./pages/freelancers/AllFreelancers";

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
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/my-gigs" element={<MyGigs />} />
        <Route path="/add-gig" element={<AddGig />} />
        <Route path="/edit-gig/:id" element={<EditGig />} />
        <Route path="/gigs" element={<AllGigs />} />
        <Route path="/gig/:id" element={<GigDetails />} />
        <Route path="/freelancers" element={<AllFreelancers />} />
        <Route path="/freelancer/:id" element={<FreelancerDetails />} />
      </Routes>
      
    </Router>
  );
}
