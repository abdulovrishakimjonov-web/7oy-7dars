import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

import Home from "../pages/home/Home";
import Materials from "../pages/materials/Materials";
import Machines from "../pages/Machines/Machines";
import Construction from "../pages/Construction";
import Mechanization from "../pages/Mechanization";
import Equipment from "../pages/Equipment";
import Classifier from "../pages/Classifier";
import Sections from "../pages/Sections";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/materials/*" element={<Materials />} />
        <Route path="/machines" element={<Machines />} />
        <Route path="/construction" element={<Construction />} />
        <Route path="/mechanization" element={<Mechanization />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/classifier" element={<Classifier />} />
        <Route path="/sections" element={<Sections />} />
      </Route>
    </Routes>
  );
}
