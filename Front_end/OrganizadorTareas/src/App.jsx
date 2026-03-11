import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Encabezado from "./components/Encabezado.jsx";
import Cuerpo from "./components/Cuerpo.jsx";
import Pie from "./components/Pie.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Encabezado />
              <Cuerpo />
              <Pie />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
