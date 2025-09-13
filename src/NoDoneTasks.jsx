import { useContext, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { ToDosContext } from "./contexts/TodosContext"
import AlertDialogDelete from "./AlertDialogDelete";

export default function NoDoneTasks({ handelReverseCompletedOperation, handelEditOperation, handelDeleteOperation }) {
    const TaskData = useContext(ToDosContext);
    const [open, setOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);
    
        function handeCloseOperation() {
            setOpen(false);
            setTaskToDelete(null);
        }

    const taskList = TaskData.map((task) => {
        if (!task.isCompleted) {
            return (
            <div className="task" key={task.id}>
                <div className="task-info">
                    <h2 className="task-title">{task.title}</h2>
                    <p className="task-desc">{task.description}</p>
                </div>
                <div className="task-icons">
                    <div
                        style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: task.isCompleted ? "#16a34a" : "#e5e7eb",
                            transition: "all 0.3s ease"
                        }}
                        onClick={
                            () => {
                                handelReverseCompletedOperation(task.id);
                            }
                        }
                    >
                        <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="icon success"
                            style={{
                                width: "70%",
                                color: task.isCompleted ? "#fff" : "#16a34a"
                            }}
                        />
                    </div>
                    <div onClick={
                        () => {
                            handelEditOperation(task.id)
                        }
                    } >
                        <FontAwesomeIcon icon={faPen} className="icon edit" />
                    </div>
                    <div onClick={() => {
                            setTaskToDelete(task.id);
                            setOpen(true);
                            }}>
                        <FontAwesomeIcon icon={faTrash} className="icon delete" />
                    </div>
                </div>
            </div>
        )
        } 
        
    })
    return (
        <>
            <AlertDialogDelete
                        open={open}
                        handeCloseOperation={handeCloseOperation}
                        onConfirm={() => handelDeleteOperation(taskToDelete)}
                    />
            {taskList}
        </>
    )
}