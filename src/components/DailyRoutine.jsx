import { useState } from "react";

export default function DailyRoutine({routine, setRoutine}){
    //state vars 
    const [checked, setChecked] = useState([]); //when presenting, explain techincal challenges of wanting this to be a boolean logically, but actually needed to be an array.
    const [editMode, setEditMode] = useState(false);

    function logStep(idToLog){
        //toggle checked and unchecked. 
        if (checked.includes(idToLog)){
            setChecked(checked.filter((i) => i !== idToLog));
        } else {
            setChecked([...checked, idToLog]);
        }
    }
    function deleteStep(idToDelete){
        setRoutine({ // calling the setter
            ...routine, //... creates a new copy of the array. This is needed for react to realize the routine variable has been changed. Updating the existing array/object is not enough.
            steps: routine.steps.filter((step) => step.id !== idToDelete),
        });
    }
    if (!routine) {
        return <p>Pick a routine from the Templates page first.</p>;
    }
    function addStep(){
        setRoutine({
            ...routine,                     //Date.now() gives a unique ID
            steps: [...routine.steps, { id: Date.now(), text: "", duration: 5 }],
        });
    }
    function editText(idToEdit, txtField, newText) {
        setRoutine({
            ...routine,
            steps: routine.steps.map((step) => step.id === idToEdit ? { ...step, [txtField]: newText } : step
            ), 
        });
    }
    function validateStep(step){
        if (step.text.trim() === "") {
            return("Field cant be empty");
        }
        if (step.duration < 1 || step.duration > 180){
            return("Number too high or too low");
        }
        return("");
    }
    const hasError = routine.steps.some((step) => validateStep(step) !== "");
    if (editMode){
        return(
            <section className="daily-routine">
                <h2>Edit Mode</h2>
                    <form onSubmit={handleSubmit}>
                    <ul className="edit-mode">
                        <label htmlFor="routine-name">Routine name</label>
                        <input id="routine-name" value={routine.name}
                            onChange={(event) => setRoutine({ ...routine, name: event.target.value })}
                        />
                        {routine.steps.map((step) => (
                            <li key={step.id}>
                                <input className="edit-text" value={step.text} 
                                onChange={(event) => editText(step.id, "text", event.target.value)}/>
                                <input className="edit-duration" type="number" min="1" max="180" value={step.duration}
                                onChange={(event) => editText(step.id, "duration", Number(event.target.value))}
                                />
                                <button type="button" onClick={() => deleteStep(step.id)}>Delete</button>
                                {validateStep(step) && <p className="error">{validateStep(step)}</p>}
                            </li>
                        ))}
                    </ul>
                    <button onClick={addStep}>Add step</button>
                    <button className="done-button" disabled={hasError} >done</button>
                    </form>
            </section>
        )
    }
    function handleSubmit(event) {
        event.preventDefault();   // stop the page from reloading
        setEditMode(false);
    }
    // this routine finished check needed to go here, otherwise it would trigger during edit mode.
    const doneCount = routine.steps.filter((step) => checked.includes(step.id)).length;
    const allDone = routine.steps.length > 0 && doneCount === routine.steps.length;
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
            <h3>{doneCount} of {routine.steps.length} steps completed</h3>
            {allDone && <p className="finished">Routine complete! 🎉</p>}
            <button className="edit-button" onClick={() => setEditMode(true)}>Edit</button>
        </section>
    )
}