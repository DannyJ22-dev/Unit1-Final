import RoutineCard from "./RoutineCard"

export default function Templates({onSelectRoutine}){
    //js data for different templates.
    const routineData = [
        {
            id: 1, 
            name: "Gym Rat", 
            steps: [
                {id: 101, text: "Warm up and stretch", duration: 5}, //need unique id's for mapping
                {id: 102, text: "Workout", duration: 60},
                {id: 103, text: "Drink protein shake", duration: 2},
            ],
        },
        {
            id: 2, 
            name: "Morning Zen", 
            steps: [
                {id: 201, text: "Yoga", duration: 20}, 
                {id: 202, text: "20 pushups", duration: 1},
                {id: 203, text: "Meditation", duration: 10},
            ],
        },
        {
            id: 3, 
            name: "Headstart", 
            steps: [
                {id: 301, text: "Solve Wordle", duration: 5}, 
                {id: 302, text: "Go for walk", duration: 20},
                {id: 303, text: "Feed cat", duration: 1},
                {id: 304, text: "Make tea", duration: 5},
            ],
        },
        {
            id: 4, 
            name: "Blank Slate", 
            steps: [
                {id: 401, text: "", duration: 0}, 
                {id: 402, text: "", duration: 0},
                {id: 403, text: "", duration: 0},
            ],
        }
    ] 
    return(
        <section className="templates">
            <h2>Mornings are important, so start your day out right.</h2>
            <h2>Choose your routine and edit it to your liking.</h2>
            <div className="layout">
                {routineData.map((routine) => (
                    <RoutineCard key={routine.id} routine={routine} onSelect={onSelectRoutine} />
                ))}    
            </div>
        </section>
    )
}