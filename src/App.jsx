import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import StudentPanel from "./pages/StudentPanel.jsx";
import EnquiryForm from "./pages/EnquiryForm.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/student" element={<StudentPanel />} />
          <Route path="/enquiry" element={<EnquiryForm />}  />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
