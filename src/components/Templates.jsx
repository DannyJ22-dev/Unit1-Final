export default function Templates(){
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
            <h2>Choose your starting point</h2> 
            <div className="layout">
                <div className="routine">
                    <h3 className="routine-heading">Gym Rat</h3>
                    <ul className="routine-steps">
                        <li>Warm up and stretch</li>
                        <li>Workout</li>
                        <li>Drink protein shake</li>
                    </ul>
                </div>
                <div className="routine">
                    <h3 className="routine-heading">Morning Zen</h3>
                    <ul className = "routine-steps">
                        <li>Yoga</li>
                        <li>20 pushups</li>
                        <li>Meditation</li>
                    </ul>
                </div>
                <div className="routine">
                    <h3 className="routine-heading">Headstart</h3>
                    <ul className = "routine-steps">
                        <li>Solve Wordle</li>
                        <li>Go for walk</li>
                        <li>Feed cat</li>
                        <li>Make tea</li>
                    </ul>
                </div>
                <div className="routine">
                    <h3 className="routine-heading">Blank Slate</h3>
                    <ul className = "routine-steps">
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </div>
            </div>
        </section>
    )
}