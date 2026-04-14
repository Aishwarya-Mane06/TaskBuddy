
import React, {useState} from 'react';
function Home() {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState({todo: [], ongoing: [], completed: []});

    const handleInputChange = (e) => {
        setTask(e.target.value);
    };

    const addTask = () => {
        if (task.trim() !== '') {
            setTasks((prevTasks) => ({
                ...prevTasks,
                todo: [...prevTasks.todo, task],
            }));
            setTask('');
        }
    };
    const moveTask = (currentCategory, targetCategory, taskToMove) => {
        setTasks((prevTasks) => {
            const updatedCurrent = prevTasks[currentCategory].filter(
                (t) => t !== taskToMove
            );
            const updatedTarget = [...prevTasks[targetCategory], taskToMove];
            return { ...prevTasks, [currentCategory]: updatedCurrent, [targetCategory]: updatedTarget };
        });
    };
    const deleteTask = (category, taskToDelete) => {
        setTasks((prevTasks)=> {
            const updated = prevTasks[category].filter(
                (t)=> t !== taskToDelete
            );
            return {
                ...prevTasks, [category]: updated,
            };
        });
    };

    return (
        <div className="home">
            <form
                className="task-form"
                onSubmit={(e) => {
                 e.preventDefault();
                 addTask();
                }}
            >
                <input
                    type="text"
                    placeholder="Enter task..."
                    className="task-input"
                    value={task}
                    onChange={handleInputChange}
                />
                <button
                    type="button"
                    className="add-task-button"
                    onClick={addTask}
                >
                    ADD TASK
                </button>
            </form>
            <div className="task-sections">
                {/* To-Do Section */}
                <div className="task-section">
                    <h2>To-Do Tasks</h2>
                    <ul>
                        {tasks.todo.map((t, index) => (
                            <li key={index}>
                                {t}
                                <button 
                                    onClick={() => moveTask('todo', 'ongoing', t)}
                                >
                                    Move to Ongoing
                                </button>
                                <button
                                    onClick={() => moveTask('todo', 'completed', t)}
                                >
                                    Move to Completed
                                </button>
                                <button onClick={()=> deleteTask('todo', t)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Ongoing Section */}
                <div className="task-section">
                    <h2>Ongoing Tasks</h2>
                    <ul>
                        {tasks.ongoing.map((t, index) => (
                            <li key={index}>
                                {t}
                                <button
                                    onClick={() => moveTask('ongoing', 'todo', t)}
                                >
                                    Move to To-Do
                                </button>
                                <button 
                                    onClick={() => moveTask('ongoing', 'completed', t)}
                                >
                                    Move to Completed
                                </button>
                                <button onClick={()=> deleteTask('ongoing', t)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Completed Section */}
                <div className="task-section">
                    <h2>Completed Tasks</h2>
                    <ul>
                        {tasks.completed.map((t, index) => (
                            <li key={index}>
                                {t}
                                <button
                                    onClick={()=> moveTask('completed', 'todo', t)}
                                >
                                    Move to To-Do
                                </button>
                                <button 
                                    onClick={()=>moveTask('completed', 'ongoing', t)}
                                >
                                    Move to Ongoing
                                </button>
                                 <button onClick={()=> deleteTask('completed', t)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
export default Home;