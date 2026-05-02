import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import TasksPage from "./components/pages/TasksPage";
import AboutPage from "./components/pages/AboutPage.jsx";
 

function App() {

  return (
    <div className='app'>
      <Header />

      <div className="main">
        <Routes>
          <Route path="/" element={<TasksPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>

      <Footer/>
      
    </div>
  )
}



export default App
