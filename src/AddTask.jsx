
import { useState } from "react"

export default function AddTask({ handelAddTaskOperation, placeOfTask }) {
    const [taskTitle, setTaskTitle] = useState("");
    return (
        <div className="add-task">
            <form>
                <input type="text" placeholder="أضافه عنوان مهمه جديده" value={taskTitle}
                    onChange={
                        (event) => {
                            setTaskTitle(event.target.value);
                        }
                    }
                />
                <button type="button" className="btn btn-primary" onClick={
                    () => {
                        handelAddTaskOperation(taskTitle, placeOfTask);
                        setTaskTitle("")
                    }
                }>
                    أضافه</button>
            </form>
        </div>
    )
}