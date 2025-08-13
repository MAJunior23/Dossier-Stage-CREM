import "./index.css";
import Accueil from "./pages/accueil";
import Menu from "./pages/menu";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Connexion from "./pages/connexion";
import Inscription from "./pages/inscription";
import Profil from "./pages/profil";
import Programme from "./pages/programme";
import TrainingExercises from "./pages/TrainingExercises";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/TrainingExercises" element={<TrainingExercises />} />
          <Route path="/programme" element={<Profil />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="connexion" element={<Connexion />} />
          <Route path="inscription" element={<Inscription />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
