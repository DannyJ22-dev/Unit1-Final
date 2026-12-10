import { useState } from 'react'
import './App.css'
import Templates from './components/Templates'
import DailyRoutine from './components/DailyRoutine';

function App() {
//component to display
const [page, setPage] = useState("templates");
const [routine, setRoutine] = useState(null);

function handleSelectRoutine(selectedRoutine){
  setRoutine(selectedRoutine);
  setPage("dailyRoutine");
}

  return (
    <>
      <header>Morning Momentum</header>
      {page === "templates" && <Templates onSelectRoutine={handleSelectRoutine}/>}
      {page === "dailyRoutine" && <DailyRoutine routine={routine} setRoutine={setRoutine}/>}
      <footer>©️ 2026 Danny Jensen <a href="https://github.com/DannyJ22-dev/Unit1-Final"></a></footer>
    </>
  )
}

export default App
