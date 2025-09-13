    import { useContext, useEffect, useState } from "react";
    import { ToDosContext } from "./contexts/TodosContext";

    export default function StateTasks() {
    const tasksData = useContext(ToDosContext);  // state

    const [stateTasks, setStateTask] = useState({ // state
        all: 0,
        done: 0,
        notDone: 0,
    });

    useEffect(() => {
        if (tasksData && Array.isArray(tasksData)) {
        const all = tasksData.length;
        const done = tasksData.filter((t) => t.isCompleted).length;
        const notDone = all - done;

        setStateTask({ all, done, notDone });
        }
    }, [tasksData]);

    return (
        <div className="parent-state">
        <div className="state all">
            <h2 className="number-task">{stateTasks.all}</h2>
            <h2 className="title">كل المهام</h2>
        </div>
        <div className="state done">
            <h2 className="number-task">{stateTasks.done}</h2>
            <h2 className="title">المهام المنجزة</h2>
        </div>
        <div className="state notdone">
            <h2 className="number-task">{stateTasks.notDone}</h2>
            <h2 className="title">المهام غير المنجزة</h2>
        </div>
        </div>
    );
    }
