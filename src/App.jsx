import { Routes, Route } from "react-router";
import Form from "./Pages/Form";
import Login from "./Pages/Login";
import Welcome from "./Pages/Welcome";
export default function App() {
  return (
    <div className="bg-[#f0f2f5]">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Form" element={<Form />} />
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </div>
  );
}
