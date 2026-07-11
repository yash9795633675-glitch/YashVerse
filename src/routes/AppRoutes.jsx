import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import SGPA from "../pages/SGPA";
import Notes from "../pages/Notes";
import PYQ from "../pages/PYQ";
import Profile from "../pages/Profile";
import StudyPlanner from "../pages/StudyPlanner";
import Admin from "../pages/Admin";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/sgpa" element={<SGPA />} />

      <Route path="/pyq" element={<PYQ />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="/study-planner" element={<StudyPlanner />} />

      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default AppRoutes;