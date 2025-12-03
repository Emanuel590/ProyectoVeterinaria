// import { Route, Routes } from 'react-router-dom'
import "../src/global/styles/index.css";
import Dashboard from "./layouts/dashBoardLayout/Dashboard";
import Chatbot from "./global/components/Chatbot";

function App() {
  return (
    <div className="">
      <Dashboard />
      <Chatbot />
    </div>
  );
}

export default App;
