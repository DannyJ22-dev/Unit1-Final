export default function RoutineCard({routine, onSelect}) {
    return(
        <div className="routine" key={routine.id}>
                <h3 className="routine-heading">{routine.name}</h3>
                    <ul className="routine-steps" onClick={() => onSelect(routine)}>
                        {routine.steps.map((step) => ( //nested map >:D (mapping the steps, text and duration)
                            <li key={step.id}>{step.text} 
                            <span className="duration">{step.duration}m</span>
                            </li>
                        ))}
                    </ul>
        </div>
    )
}