import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PayslipPage from "./pages/PayslipPage";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/payslip" element={<PayslipPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
