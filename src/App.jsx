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
      {page === "templates" && <Templates onSelectRoutine={handleSelectRoutine}/>}
      {page === "dailyRoutine" && <DailyRoutine routine={routine} setRoutine={setRoutine}/>}
    </>
  )
}

export default App
