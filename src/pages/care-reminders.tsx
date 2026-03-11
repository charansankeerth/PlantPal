import React, { useState } from "react";
import { mockTasks, Task } from "@/src/lib/mockData";
import { TaskTable } from "@/src/components/reminders/task-table";
import { TaskCard } from "@/src/components/reminders/task-card";
import { AddReminderModal } from "@/src/components/reminders/add-reminder-modal";
import { Button } from "@/src/components/ui/button";
import { Plus, CalendarCheck, Filter } from "lucide-react";

export default function CareRemindersPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Overdue' | 'Completed'>('All');

  const handleComplete = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'Completed' } : t));
  };

  const handleSnooze = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'Snoozed' } : t));
  };

  const handleEdit = (id: string) => {
    console.log("Edit task", id);
  };

  const handleAddReminder = (data: any) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      plantId: 'temp',
      plantName: data.plantName,
      plantImage: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=800', // Placeholder
      type: data.taskType,
      dueDate: data.nextDueDate,
      frequency: parseInt(data.frequency),
      priority: 'Medium',
      status: 'Pending',
      notes: data.notes
    };
    setTasks([...tasks, newTask]);
  };

  const filteredTasks = tasks.filter(t => filter === 'All' || t.status === filter);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <CalendarCheck className="text-[var(--color-primary)]" />
            Care Reminders
          </h1>
          <p className="text-slate-500 mt-1">Manage your plant care schedule and never miss a watering.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus size={18} /> Add Reminder
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Pending', 'Overdue', 'Completed'].map((f) => (
          <Button 
            key={f}
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f as any)}
            className="whitespace-nowrap"
          >
            {f}
          </Button>
        ))}
      </div>

      {/* Upcoming Tasks Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Upcoming Tasks</h2>
        <TaskTable 
          tasks={filteredTasks} 
          onComplete={handleComplete} 
          onSnooze={handleSnooze} 
          onEdit={handleEdit} 
        />
      </div>

      {/* Task Cards Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Task Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onComplete={handleComplete} 
              onEdit={handleEdit} 
            />
          ))}
        </div>
      </div>

      <AddReminderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddReminder} 
      />
    </div>
  );
}
