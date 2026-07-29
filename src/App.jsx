import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import HistoryChart from "./pages/HistoryChart";
import Header from "./components/header/Header";

function App() {
  return (
    <>
      <BrowserRouter>

      <Header />
        
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/chart" element={<HistoryChart />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
