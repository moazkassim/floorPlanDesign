import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./components/Home.jsx"));
const Team = lazy(() => import("./components/Team.jsx"));
const Login = lazy(() => import("./components/Login/Login.jsx"));
const ForgetPassword = lazy(
  () => import("./components/ForgetPassword/ForgetPassword.jsx")
);
const Register = lazy(() => import("./components/Register/Register.jsx"));
const ContactUs = lazy(() => import("./components/ContactUs.jsx"));
const AboutProject = lazy(() => import("./components/AboutProject.jsx"));
const ViewPlanify = lazy(
  () => import("./components/studio/ViewPlanify/ViewPlanify.jsx")
);
const Studio = lazy(() => import("./components/studio/planify-pixi.js"));
const Scene = lazy(() => import("./components/ThreeD/Scene.jsx"));

function App() {
  return (
    <Router>
      <div className="overflow-hidden">
        <Suspense
          fallback={
            <div
              role="status"
              style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}
            >
              Loading...
            </div>
          }
        >
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="team" element={<Team />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgetPassword" element={<ForgetPassword />} />
            <Route path="/register" element={<Register />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about-project" element={<AboutProject />} />
            <Route path="/ViewPlanify" element={<ViewPlanify />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/scene" element={<Scene />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
