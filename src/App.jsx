import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/layout/Navbar";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import TermsPrivacy from "./pages/TermsPrivacy";
import Profile from "./pages/Profile";

import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import VerifyOtp from "./pages/Auth/VerifyOtp";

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

import AllFreelancers from "./pages/freelancers/AllFreelancers";
import FreelancerDetails from "./pages/freelancers/FreelancerDetails";

import ProposalList from "./pages/proposals/ProposalList";
import ProposalDetail from "./pages/proposals/ProposalDetail";
import SubmitProposal from "./pages/proposals/SubmitProposal";
import JobProposals from "./pages/proposals/JobProposals";
import ClientProposalsOverview from "./pages/proposals/ClientProposalsOverview";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms-privacy" element={<TermsPrivacy />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/jobs" element={<Job />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/all-jobs" element={<AllJobs />} />
          <Route path="/job/:id" element={<JobDetails />} />
          <Route path="/jobs/update/:id" element={<UpdateJob />} />
          <Route path="/gigs" element={<AllGigs />} />
          <Route path="/my-gigs" element={<MyGigs />} />
          <Route path="/add-gig" element={<AddGig />} />
          <Route path="/gig/:id" element={<GigDetails />} />
          <Route path="/edit-gig/:id" element={<EditGig />} />
          <Route path="/freelancers" element={<AllFreelancers />} />
          <Route path="/freelancer/:id" element={<FreelancerDetails />} />
          <Route path="/proposals" element={<ProposalList />} />
          <Route path="/proposals/:id" element={<ProposalDetail />} />
          <Route path="/submit-proposal" element={<SubmitProposal />} />
          <Route
            path="/client/jobs/:jobId/proposals"
            element={<JobProposals />}
          />
          <Route
            path="/client/proposals-overview"
            element={<ClientProposalsOverview />}
          />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </Router>
    </AuthProvider>
  );
}
