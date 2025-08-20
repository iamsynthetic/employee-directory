import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Employee from "./Employee";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/*<Route path="/employee/:userid" element={<Employee />} />*/}
    </Routes>
  );
}

export default App;
