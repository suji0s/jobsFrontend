import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Addjob from "./pages/AddJobs";

import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add-jobs" element={<AddUser />} />
      
    </Routes>
  );
};
export default App;
