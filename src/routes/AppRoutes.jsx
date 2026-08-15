import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import SGPA from "../pages/SGPA";

import Notes from "../pages/Notes";
import SubjectPage from "../pages/SubjectPage";
import UnitPage from "../pages/UnitPage";

import PYQ from "../pages/PYQ";
import Syllabus from "../pages/Syllabus";
import SavedNotes from "../pages/SavedNotes";
import SavedPyqs from "../pages/SavedPyqs";
import Profile from "../pages/Profile";
import StudyPlanner from "../pages/StudyPlanner";
import Admin from "../pages/Admin";
import SubjectDetails from "../pages/SubjectDetails";
import ProtectedRoute from "../components/ProtectedRoute";
import FacultyLogin from "../pages/FacultyLogin";
import AdminLogin from "../pages/AdminLogin";
import FacultyDashboard from "../pages/FacultyDashboard";
import StudentApproval from "../pages/StudentApproval";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/sgpa" element={<SGPA />} />
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route path="/saved-notes" element={<SavedNotes />} />
<Route path="/faculty/login" element={<FacultyLogin />} />
<Route path="/faculty" element={<FacultyLogin />} />
<Route
  path="/faculty/dashboard"
  element={
    <ProtectedRoute>
      <FacultyDashboard />
    </ProtectedRoute>
  }
/>
<Route path="/admin/login" element={<AdminLogin />} />

<Route path="/saved-pyqs" element={<SavedPyqs />} />
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
      {/* Notes */}
      <Route path="/notes" element={<Notes />} />
      <Route path="/notes/:year" element={<SubjectPage />} />
      <Route path="/notes/:year/:subject" element={<UnitPage />} />
      <Route path="/subject/:subjectName" element={<SubjectDetails />} />
      <Route
  path="/subject/:year/:subject"
  element={<SubjectDetails />}
/>

      {/* PYQ */}
      <Route path="/pyq" element={<PYQ />} />
      <Route path="/pyq/:year" element={<SubjectPage />} />
      <Route path="/pyq/:year/:subject" element={<UnitPage />} />

      {/* Syllabus */}
      <Route path="/syllabus" element={<Syllabus />} />
      <Route path="/syllabus/:year" element={<SubjectPage />} />
      <Route path="/syllabus/:year/:subject" element={<UnitPage />} />

      <Route path="/study-planner" element={<StudyPlanner />} />

      <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/student-approval"
  element={
    <ProtectedRoute>
      <StudentApproval />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default AppRoutes;