export default function Templates(){
    return(
        <section className="templates">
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
            </div>
        </section>
    )
}