import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterForm from "./components/Registro";
import Home from "./Paginas/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterForm />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;