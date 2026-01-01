import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostAd from "./pages/PostAd";
import Admin from "./pages/Admin";
import AdDetail from "./pages/AdDetail";
import UserAds from "./pages/UserAds";
import DataManager from "./pages/DataManager";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recherche" element={<Search />} />
        <Route path="/annonce/:id" element={<AdDetail />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/publier" element={<PostAd />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/mes-annonces" element={<UserAds />} />
        <Route path="/gestionnaire-donnees" element={<DataManager />} />
      </Routes>
    </Router>
  );
}