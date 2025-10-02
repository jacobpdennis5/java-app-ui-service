import { BrowserRouter as Router,Route,Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddActivity from "./components/AddActivity";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/add-activity" element={<AddActivity/>} />
      </Routes>
    </Router>
  )
}

export default App;
