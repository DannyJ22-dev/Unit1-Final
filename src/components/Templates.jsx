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
    ] //now to figure out how to map this 0_o

    return(
        <section className="templates">
            <h2>Mornings are important, so start your day out right.</h2>
            <h2>Choose your routine and edit it to your liking.</h2>
            <div className="layout">
            {routineData.map((routine) => (
                <div className="routine" key={routine.id}>
                <h3 className="routine-heading">{routine.name}</h3>
                <ul className="routine-steps" onClick={() => onSelectRoutine(routine)}>
                    {routine.steps.map((step) => ( //nested map >:D
                        <li key={step.id}>{step.text} 
                        <span className="duration">{step.duration}m</span>
                        </li>
                    ))}
                </ul>
                </div>
            ))}    
            </div>
            <footer></footer>
        </section>
    )
}