import { useState } from 'react'
import { Route, Routes, NavLink, useNavigate } from 'react-router';
import './App.css'
import Templates from './components/Templates'
import DailyRoutine from './components/DailyRoutine';
import About from './components/About';


function App() {
//component to display
//const [page, setPage] = useState("templates"); old page swapping code
const [routine, setRoutine] = useState(null);
const navigate = useNavigate();

function handleSelectRoutine(selectedRoutine){
  setRoutine(selectedRoutine);
  navigate("/routine");
}

  return (
    <>
      <header>
        <h2>Morning Momentum</h2>
        <nav>
          <NavLink to="/">Templates</NavLink>
          <NavLink to="/routine">My Routine</NavLink>
          <NavLink to="/about">About</NavLink> 
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Templates onSelectRoutine={handleSelectRoutine}/>}/>
          <Route path="/routine" element={<DailyRoutine routine={routine} setRoutine={setRoutine}/>}/>
          <Route path="/about" element={<About/>}/>
        </Routes>
      </main>

      <footer>
        ©️ 2026 Danny Jensen <a href="https://github.com/DannyJ22-dev/Unit1-Final" target="_blank">Link to github</a>
      </footer>
    </>
  )
}

export default App
