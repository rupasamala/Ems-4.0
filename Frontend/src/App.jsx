import { Routes, BrowserRouter,Route } from "react-router-dom";
import Signup from "./pages/Auth_pages/Signup";
import Login from "./pages/Auth_pages/Login";
import ForgotPassword from "./pages/Auth_pages/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
