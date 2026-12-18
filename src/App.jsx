import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import Home from "./pages/Home";
import Store from "./pages/Store";
import Help from "./pages/Help";
import Join from "./pages/Join";
import Signin from "./pages/Signin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="store" element={<Store />} />
        <Route path="help" element={<Help />} />
        <Route path="join" element={<Join />} />
        <Route path="signin" element={<Signin />} />
      </Route>
    </Routes>
  );
}

export default App;