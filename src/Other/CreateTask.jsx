import { useContext, useState } from "react"
import React from 'react'
import NewTask from "../TaskList/NewTask"
import { AuthContext } from "../Context/AuthContext"

function CreateTask() {
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [taskasiginTo, setTaskasiginTo] = useState('')
    const [taskCategory, setTaskCategory] = useState('')
    const [taskDescription, setTaskDescription] = useState('')




//     const formSubmitHandler = (e) => {
//         e.preventDefault()
//         const task = {
//             taskCatgory,
//             taskDate,
//             taskDescription,
//             taskTitle,
//             active: false,
//             newTask: true,
//             failed: false,
//             completed: false,
//         }

//      const formSubmitHandler = (e) => {
//     e.preventDefault();

//     const task = {
//         taskCatgory,
//         taskDate,
//         taskDescription,
//         taskTitle,
//         active: false,
//         newTask: true,
//         failed: false,
//         completed: false,
//     };

//     const data = JSON.parse(
//         localStorage.getItem('Employee') || '[]'
//     );

//     data?.forEach(element => {
//         if (taskasiginTo == element.firstName) {
//             element.tasks.push(task);

//             element.taskNumbers.newTask+=1
               
//         }
//     });

//     console.log(data);

//     localStorage.setItem('Employee', JSON.stringify(data));
// };
//         // setTaskTitle('');
//         // setTaskDate('');
//         // setTaskCatgory('');
//         // setTaskDescription('');
//         // setTaskasiginTo('')


//     }
const { UserData, setUserData } = useContext(AuthContext);

const formSubmitHandler = (e) => {
    e.preventDefault();

    const task = {
        taskCategory,
        taskDate,
        taskDescription,
        taskTitle,
        active: false,
        newTask: true,
        failed: false,
        completed: false,
    };

    const currentEmployees = Array.isArray(UserData?.Employee)
        ? UserData.Employee
        : JSON.parse(localStorage.getItem('Employee') || '[]');

    const updatedEmployees = currentEmployees.map((element) => {
        const isMatch =
            element.firstName?.trim().toLowerCase() ===
            taskasiginTo?.trim().toLowerCase();

        if (!isMatch) return element;

        const existingTasks = Array.isArray(element.tasks) ? element.tasks : [];
        const currentNewCount = Number(element.taskNumbers?.newTask) || 0;

        return {
            ...element,
            tasks: [...existingTasks, task],
            taskNumbers: {
                ...element.taskNumbers,
                newTask: currentNewCount + 1,
            },
        };
    });

    // 1. localStorage update karein
    localStorage.setItem('Employee', JSON.stringify(updatedEmployees));

    // 2. Context state update karein (Admin ko waise hi rakhte hue)
    setUserData((prev) => ({
        ...prev,
        Employee: updatedEmployees,
    }));

    // 3. Form reset karein
    setTaskTitle('');
    setTaskCategory('');
    setTaskasiginTo('');
    setTaskDate('');
    setTaskDescription('');
};
  return (
        <div className="p-8 bg-[#1c1c1c] mt-7 w-full rounded">
            <form
                onSubmit={formSubmitHandler}
                className="flex items-start justify-between w-full flex-wrap"
            >
                <div className="w-1/2">
                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className="text-sm outline-none py-1 px-2 w-5/6 bg-transparent border-[2px] border-gray-400 mb-2 rounded"
                            type="text"
                            placeholder="Make a ui design"
                        />
                    </div>

                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            className="text-sm outline-none py-1 px-2 w-5/6 bg-transparent border-[2px] border-gray-400 mb-2 rounded"
                            type="date"
                        />
                    </div>

                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
                        <input
                            value={taskasiginTo}
                            onChange={(e) => setTaskasiginTo(e.target.value)}
                            className="text-sm outline-none py-1 px-2 w-5/6 bg-transparent border-[2px] border-gray-400 mb-2 rounded"
                            type="text"
                            placeholder="Employee Name"
                        />
                    </div>

                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
                        <input
                            value={taskCategory}
                            onChange={(e) => setTaskCategory(e.target.value)}
                            className="text-sm outline-none py-1 px-2 w-5/6 bg-transparent border-[2px] border-gray-400 mb-2 rounded"
                            type="text"
                            placeholder="Design, Dev, etc"
                        />
                    </div>
                </div>

                <div className="w-2/5 flex flex-col items-start">
                    <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        className="w-full h-44 text-sm outline-none py-1 px-2 bg-transparent border-[2px] border-gray-400 mb-2 rounded"
                        cols="30"
                        rows="10"
                    />
                    <button
                        type="submit"
                        className="py-3 px-5 bg-emerald-500 hover:bg-emerald-600 rounded active:scale-95 cursor-pointer text-sm w-full"
                    >
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateTask