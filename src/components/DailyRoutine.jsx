import { useState } from "react";

export default function DailyRoutine({routine}){
    //state vars 
    const [checked, setChecked] = useState([]); //when presenting, explain techincal challenges of wanting this to be a boolean logically, but actually needed to be an array.
    const [editMode, setEditMode] = useState(false);

    console.log("editMode: " + editMode);
    if (checked.length >= routine.steps.length){
        return(
            <h2>Routine Finished!</h2>
        )
    }
    function logStep(stepId){
        //toggle checked and unchecked.
        if (checked.includes(stepId)){
            setChecked(checked.filter((i) => i !== stepId));
        } else {
            setChecked([...checked, stepId]);
        }
    }
    if (editMode){
        return(
            <section>
                <p>editing</p>
                <button className="done-button" onClick={() => setEditMode(false)}>done</button>
            </section>
        )
    }
    return(
        <section className="daily-routine">
            <h2>{routine.name}</h2>
            <div className="routine">
                <ul className="routine-steps">
                    {routine.steps.map((step) => ( 
                        <li key={step.id} className={checked.includes(step.id) ? "done" : ""} onClick={() => logStep(step.id)}>
                            {step.text} 
                            <span className="duration">{step.duration}m</span>
                        </li>
                    ))}
                </ul>
            </div>
            <h3>{checked.length} of {routine.steps.length} steps completed</h3>
            <button className="edit-button" onClick={() => setEditMode(true)}>Edit</button>
        </section>
    )
}