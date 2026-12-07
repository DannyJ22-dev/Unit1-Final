import { useState } from 'react'
import './App.css'
import Templates from './components/Templates'
import DailyRoutine from './components/DailyRoutine';

function App() {
//component to display
const [page, setPage] = useState("templates");
const [routine, setRoutine] = useState(null);
const [log, setLog] = useState({}); // will need to pass the routine item as an object here.

function handleSelectRoutine(selectedRoutine){
  setRoutine(selectedRoutine);
  setPage("dailyRoutine");
}

  return (
    <>
      {page === "templates" && <Templates onSelectRoutine={handleSelectRoutine}/>}
      {page === "dailyRoutine" && <DailyRoutine routine={routine}/>}
    </>
  )
}

export default App
