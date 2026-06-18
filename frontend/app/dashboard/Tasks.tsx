"use client";
import {useState, useEffect} from "react";
import {useRouter} from "next/navigation";
import api from "@/lib/api";
import {ready} from "next/dist/build/output/log";

type Priority = "HIGH"| "MEDIUM"| "LOW";

type Task = {
    id?: number;
    title: string;
    description: string;
    priority: string;
    deadline: string;
    status: string;
};

const emptyForm: Task = {
    title: "", description: "", priority: "MEDIUM", deadline: "", status: "TODO"
}

export default function TasksPage(){
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const[ready, setReady] = useState(false);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterPriority, setFilterPriority] = useState("all");
    const [showModal, setShowModal] = useState(false);
    const [editTask, setEditTask] = useState<Task | null>(null);
    const [form, setForm] = useState<Task>(emptyForm);


    useEffect(()=>{
        if (!localStorage.getItem("token")){
            router.push("/login");
            return;
        }
        setReady(true);
    }, [])

    useEffect(() => {
        if(ready) fetchTasks();
    }, [ready]);

    async function fetchTasks(){
        try {
            const res = await api.get("/api/tasks");
            setTasks(res.data);
        }catch (err: any){
            console.log(err.res?.status);
            console.log(err.res?.data);
            console.log(err);
        }
    }

    async function saveTask(){
        if (!form.title.trim()) return;

        try {
            if(editTask?.id){
                await api.put(`/api/tasks/${editTask.id}`, {
                   title: form.title,
                   description: form.description,
                   priority: form.priority,
                   deadline: form.deadline,
                   status: form.status,
                });
            }else {
                await api.post("/api/tasks", {
                    title: form.title,
                    description: form.description,
                    priority: form.priority,
                    deadline: form.deadline,
                    status: form.status,
                });
            }

            setShowModal(false);
            setForm(emptyForm);
            setEditTask(null);

            fetchTasks();
        }catch (err){
            console.error("saveTask error", err);
        }
    }

    async function toggleDone(task: Task){
        try {
            await api.patch(`/api/tasks/${task.id}/status`, {
                status: task.status === "DONE"
                ? "TODO"
                    : "DONE",
            });
            fetchTasks();
        }catch (err){
            console.error("toggleTask error", err);
        }
    }

    async function deleteTask(id: number){
        try {
            await api.delete(`/api/tasks/${id}`);
            fetchTasks();
        }catch (err){
            console.error("deleteTask error", err);
        }
    }
    const filtered = tasks.filter((t) =>{
       const matchQ= t.title.toLowerCase().includes(search.toLowerCase());
       const matchS = filterStatus === "all" || t.status === filterStatus;
       const matchP = filterPriority === "all" || t.priority === filterPriority;
       return matchQ && matchS && matchP;
    });

    const done = tasks.filter((t) => t.status === "DONE").length;

    if (!ready) return null;

    return (
       <main className="page">
           <div className="container-md">

               <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                   <div>
                       <h1>My tasks</h1>
                       <p className="text-sm text-primary-400 mt-0.5">{done} of {tasks.length}</p>
                   </div>
                   <button onClick={()=> {setEditTask(null); setForm(emptyForm); setShowModal(true);}}
                   className="btn-primary w-auto px-4">
                       + Add task
                   </button>
               </div>

               <div className="grid grid-cols-3 gap-3 mb-6">
                   {[
                       {label: "Total", value: tasks.length},
                       {label: "Done", value: done},
                       {label: "Remaining", value: tasks.length - done}
                   ].map((s)=>(
                       <div key={s.label} className="stat-card">
                           <p className="stat-label">{s.label}</p>
                           <p className="stat-value">{s.value}</p>
                       </div>
                   ))}
               </div>

               <div className="filter-bar">
                   <input
                       type="text"
                       value={search}
                       onChange={(e)=> setSearch(e.target.value)}
                       placeholder="Search tasks..."
                       className="search-input"
                   />
                   <select
                       value={filterStatus}
                       onChange={(e)=> setFilterStatus(e.target.value)}
                       className="filter-select">
                       <option value="all">All tasks</option>
                       <option value="TODO">To do</option>
                       <option value="DONE">Done</option>
                   </select>
                   <select
                       value={filterPriority}
                       onChange={(e)=> setFilterPriority(e.target.value)}
                       className="filter-select">
                       <option value="all">All</option>
                       <option value="HIGH">High</option>
                       <option value="MEDIUM">Medium</option>
                       <option value="LOW">Low</option>
                   </select>
               </div>

               <div className="flex flex-col gap-3">
                   {filtered.length === 0 && (
                       <p className="text-center py-16 text-primary-400 text-sm">No tasks found</p>
                   )}
                   {filtered.map((task)=> (
                       <div key={task.id} className={`task-card ${task.status === "DONE"? "task-card-done": ""}`}>

                           <button
                               onClick={()=> toggleDone(task)}
                               className={`check-btn ${task.status ==="DONE" ? "check-btn-checked": "check-btn-unchecked"}`}>
                               {task.status && <span className="text-xs">✓</span>}
                           </button>

                           <div className="flex-1 min-w-0">
                               <p className={`task-title ${task.status === "DONE" ? "task-title-done": ""}`}>
                                   {task.title}
                               </p>
                               {task.description && (
                                   <p className="task-desc">{task.description}</p>
                               )}
                               <div className="flex items-center gap-2 mt-2 flex-wrap">
                                   <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
                                   {task.status && <span className="badge badge-done">{task.status}</span>}
                                   {task.deadline && (
                                       <span className="text-xs text-primary-400">{task.deadline}</span>
                                   )}
                               </div>
                           </div>

                           <div className="flex gap-1 flex-shrink-0">
                               <button
                                   onClick={()=> {
                                       setEditTask(task);
                                       setForm(task);
                                       setShowModal(true);
                                   }}
                                   className="btn-icon-edit">
                                   ✎
                               </button>
                               <button onClick={()=> deleteTask(task.id!)} className="btn-icon-delete">
                                   ✕
                               </button>
                           </div>
                       </div>
                   ))}
               </div>
           </div>
           {showModal && (
               <div className="modal-overlay">
                   <div className="modal-card">
                       <h2 className="mb-5">{editTask ? "Edit task": "Add task"}</h2>

                       <div className="flex flex=col gap-4">
                           <div>
                               <label className="form-label">Title</label>
                               <input
                                   type="text"
                                   value={form.title}
                                   onChange={(e)=> setForm({... form, title:e.target.value})}
                                   placeholder="Task tilte"
                               />
                           </div>
                           <div>
                               <label className="form-label">Description</label>
                               <textarea
                                   value={form.description}
                                   onChange={(e)=> setForm({...form, description:e.target.value})}
                                   placeholder="Optional description"
                                   rows={3}
                               />
                           </div>
                           <div>
                               <label className="form-label">Priority</label>
                               <select
                                   value={form.priority}
                                   onChange={(e)=> setForm({...form, priority:e.target.value as Priority})}>
                                   <option value="HIGH">High</option>
                                   <option value="MEDIUM">Medium</option>
                                   <option value="LOW">Low</option>
                               </select>
                           </div>
                           <div>
                               <label className="form-label">Deadline</label>
                               <input
                                   type="date"
                                   value={form.deadline}
                                   onChange={(e)=> setForm({...form, deadline:e.target.value})}
                               />
                           </div>
                       </div>

                       <div className="flex gap-3 justify-end mt-6">
                           <button onClick={()=> setShowModal(false)} className="btn-secondary">
                               Cancel
                           </button>
                           <button onClick={saveTask} className="btn-primary w-auto px-4">
                               Save task
                           </button>
                       </div>
                   </div>
               </div>
           )}
       </main>
    );
}