import "./App.css";
import MovieCard from "./components/MovieCard";  
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Favorite from "./pages/Favorites";
import Navbar from "./components/NavBar";
function App() {
  return(
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorite" element={<Favorite />} />
        </Routes>
      </main>
    </>
  )
}
export default App;