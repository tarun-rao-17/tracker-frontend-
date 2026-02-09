import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Doubts from "./pages/Doubt";
import Stats from "./pages/Stat";
import ProtectedLayout from "./components/ProtectedLayout";
import RootRedirect from "./components/RootRedirect";

function App() {
  return (
    <Routes>
      {/* Root auto-redirect */}
      <Route path="/" element={<RootRedirect />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedLayout />}>
        <Route path="/doubts" element={<Doubts />} />
        <Route path="/stats" element={<Stats />} />
      </Route>
    </Routes>
  );
}

export default App;
