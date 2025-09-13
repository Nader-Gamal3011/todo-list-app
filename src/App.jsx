import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import Task from './Task';
import AddTask from './AddTask';
import Popup from './Popup';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ToDosContext } from './contexts/TodosContext';
import DoneTasks from './DoneTasks';
import NoDoneTasks from './NoDoneTasks';
import StateTasks from './StateTasks';

const tasks = [
  {
    id: uuidv4(),
    title: "إعداد تقرير المبيعات",
    description: "تجهيز تقرير مفصل عن المبيعات الشهرية وعرضه على الإدارة.",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "مراجعة البريد الإلكتروني",
    description: "الرد على الرسائل العاجلة وتنظيم البريد الوارد.",
    isCompleted: false,
  },
];

function App() {
  const [displayPopup, setDisplayPopup] = useState(false)
  const [popupInfo, setPopupInfo] = useState({
    id: "",
    title: "",
    description: ""
  })
  const [todos, setTodos] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    return saved && saved.length !== 0 ? saved : tasks
  })


  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    if (storedTodos) {
      setTodos(storedTodos);
    }
  }, []);


    useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);



  function handelReverseCompletedOperation(taskId) {
    const newTaskList = todos.map((task) => {
      if (task.id === taskId) {
        task.isCompleted = !task.isCompleted
      } return task
    })
    setTodos(newTaskList)
  }
  function handelAddTaskOperation(taskTitle, placeOfTask) {
    setTodos([
      ...todos, {
        id: uuidv4(),
        title: taskTitle,
        description: "",
        isCompleted: placeOfTask ? true : false,
      }
    ])
  }
  function handelEditOperation(taskId) {
    const taskToEdit = todos.find((task) => {
      return task.id === taskId
    })
    setPopupInfo({
      id: taskToEdit.id,
      title: taskToEdit.title,
      description: taskToEdit.description
    })
    setDisplayPopup(true);
  }
  function cancelEdit() {
    setDisplayPopup(false);
  }
  function sureEdit(inputsValue, taskId) {
    const taskToEdit = todos.map((task) => {
      if (task.id === taskId) {
        task.title = inputsValue.titleInputValue;
        task.description = inputsValue.descriptionInputValue
      } return task;
    })
    setTodos(taskToEdit);
    cancelEdit();
  }
  function handelDeleteOperation(taskId) {
    const newTasksAfterDeleteingOperation = todos.filter((task) => {
      return task.id !== taskId;
    })
    setTodos(newTasksAfterDeleteingOperation)
  }
  return (
    <ToDosContext.Provider value={todos}>
      <div>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />}>
              <Route index element={<>
                <Task handelReverseCompletedOperation={handelReverseCompletedOperation} handelEditOperation={handelEditOperation} handelDeleteOperation={handelDeleteOperation} />
                <AddTask handelAddTaskOperation={handelAddTaskOperation} placeOfTask={false} />
                <Popup checkedToDisplay={displayPopup} popupInfo={popupInfo} cancelEdit={cancelEdit} sureEdit={sureEdit} />

              </>} />
              <Route path="done" element={
                <>
                  <DoneTasks handelReverseCompletedOperation={handelReverseCompletedOperation} handelEditOperation={handelEditOperation} handelDeleteOperation={handelDeleteOperation} />
                  <AddTask handelAddTaskOperation={handelAddTaskOperation} placeOfTask={true} />
                  <Popup checkedToDisplay={displayPopup} popupInfo={popupInfo} cancelEdit={cancelEdit} sureEdit={sureEdit} />
                </>
              } />
              <Route path="notdone" element={
                <>
                  <>
                    <NoDoneTasks handelReverseCompletedOperation={handelReverseCompletedOperation} handelEditOperation={handelEditOperation} handelDeleteOperation={handelDeleteOperation} />
                    <AddTask handelAddTaskOperation={handelAddTaskOperation} placeOfTask={false} />
                    <Popup checkedToDisplay={displayPopup} popupInfo={popupInfo} cancelEdit={cancelEdit} sureEdit={sureEdit} />
                  </>
                </>
              } />
              <Route path="stats" element={<StateTasks />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </ToDosContext.Provider>
  );
}

export default App;
