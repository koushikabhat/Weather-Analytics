
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home"; 
import CityDetails from "./pages/CityDetails";
import ProtectedRoute from "./components/ProtectedRoute"; 



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} /> 
       

        {/* secure rotes  */}
        <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />


        {/* secure rotes  */}
        <Route
          path="/city/:cityName"
          element={
            <ProtectedRoute>
              <CityDetails />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
