export default function DailyRoutine({routine}){
    console.log(routine);
    return(
        <>
            <h2>{routine.name}</h2>
            <div className="routine">
                <ul className="checklist">
                    {routine.steps.map((step) => ( //nested map >:D
                        <li key={step.id}>{step.text} 
                        <span className="duration">{step.duration}m</span>
                        </li>
                    ))}

                </ul>

            </div>
        </>
    )
}