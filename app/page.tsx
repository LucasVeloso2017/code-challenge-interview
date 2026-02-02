'use client'
import { SubmitEvent, Suspense, useEffect, useState } from "react";
import { TaskModel } from "./task-model";

export default function Home() {
  const [taskName, setTaskName] = useState('')
  const [selectedTask, setSelectedTask] = useState('')
  const [isLoadingSubmitTask, setIsLoadingSubmitTask] = useState(false)
  const [tasks, setTasks] = useState<TaskModel[]>([])

  const handleSubmitTaskForm = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      setIsLoadingSubmitTask(true)
      await fetch('/api/task',{
        method:'POST',
        body:JSON.stringify({name:taskName})
      })
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoadingSubmitTask(false)
    }
  }

  const handleUpdateTaskForm = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      setIsLoadingSubmitTask(true)
      await fetch('/api/task',{
        method:'POST',
        body:JSON.stringify({name:taskName})
      })
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoadingSubmitTask(false)
    }
  }

  const handleEdit = (taskName:string) =>{
    setSelectedTask(taskName)
  }

  useEffect(() =>{
    (async () =>{
      const data = await fetch('/api/task')
      const json = await data.json()
      setTasks(json)
    })()
  },[isLoadingSubmitTask])

  return (

    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {!selectedTask && (
        <div className="p-6 bg-neutral-300 rounded-lg">
        <form onSubmit={handleSubmitTaskForm} className="flex flex-col gap-3" action="">
          <div className="flex flex-col gap-2">
            <label className="text-neutral-800" htmlFor="name">Task name:</label>
            <input 
              className="border border-neutral-500 rounded-lg" 
              type="text" 
              name="name" 
              id="name" 
              value={taskName}
              onChange={({target}) =>setTaskName(target.value)}
            />
          </div>
          <button type="submit" disabled={isLoadingSubmitTask} className="w-full py-3 bg-green-600 rounded-lg cursor-pointer">
            <span>Submit</span>
          </button>
        </form>
      </div>
      )}
      

      {selectedTask && (
        <div className="p-6 bg-neutral-300 rounded-lg">
        <h1 className="text-2xl">Edit Task</h1>
        <form onSubmit={handleSubmitTaskForm} className="flex flex-col gap-3" action="">
          <div className="flex flex-col gap-2">
            <label className="text-neutral-800" htmlFor="name">Task name:</label>
            <input 
              className="border border-neutral-500 rounded-lg" 
              type="text" 
              name="name" 
              id="name" 
              value={selectedTask}
              onChange={({target}) =>setSelectedTask(target.value)}
            />
          </div>
          <button type="submit" disabled={isLoadingSubmitTask} className="w-full py-3 bg-green-600 rounded-lg cursor-pointer">
            <span>Submit</span>
          </button>
        </form>
      </div>
      )}
      

      <Suspense fallback={<div>Loading....</div>}>
          <div className="flex flex-col gap-2 mt-8 bg-neutral-500 p-5 rounded-lg">
            <h1 className="text-2xl">Tasks</h1>
            <div className="flex flex-col gap-3">
              {tasks.map(item =>(
                <div key={item.id}>
                  <span> {item.name}</span>
                  <button onClick={() => handleEdit(item.name)} className="bg-amber-300 p-2 rounded-lg cursor-pointer ml-5">
                    <span className="text-black">edit</span>
                  </button>
                </div>
              ))}
            </div>            
          </div>
      </Suspense>

    </div>
  );
}
