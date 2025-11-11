import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/(Home)/Home";
import Login from "./pages/(Home)/Login";
import SignUp from "./pages/(Home)/SignUp";
import About from "./pages/(Home)/About";
import Features from "./pages/(Home)/Features";
import PrivateRoutes from "./components/PrivateRoutes";
import Dashboard from "./pages/farmer/Dashboard";
import Predict from "./pages/farmer/Predict";
import Chatbot from "./pages/farmer/Chatbot";
import Profile from "./pages/farmer/Profile";
import FAQ from "./pages/farmer/FAQ";
import User from "./pages/farmer/User";
import History from "./pages/farmer/History";
import NotFound from "./pages/NotFound";
import MarketPrice from "./pages/farmer/MarketPrice";
import CropCalendar from "./pages/farmer/CropCalendar";

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route element={<PrivateRoutes />}>
          <Route path="/farmer/dashboard" element={<Dashboard />} />
          <Route path="/farmer/predict" element={<Predict />} />
          <Route path="/farmer/history" element={<History />} />
          <Route path="/farmer/chatbot" element={<Chatbot />} />
          <Route path="/farmer/profile" element={<Profile />} />
          <Route path="/farmer/faq" element={<FAQ />} />
          <Route path="/farmer/crop-calendar" element={<CropCalendar />} />
          <Route path="/farmer/market-prices" element={<MarketPrice />} />
          <Route path="/farmer/user" element={<User />} />
          <Route path="/farmer/*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
