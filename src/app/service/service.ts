import { Injectable } from '@angular/core';

export interface Task {
  title: string;
  description: string;
  done?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];

  constructor() {}

  // Add a new task, set it as not done initially
  addTask(task: Task): void {
    this.tasks.push({ ...task, done: false });
  }

  // Get all tasks
  getTasks(): Task[] {
    return this.tasks;
  }

  // Remove a task by index
  removeTask(index: number): void {
    if (index >= 0 && index < this.tasks.length) {
      this.tasks.splice(index, 1);
    }
  }

  // Mark a task as done or undone
  toggleTaskDone(index: number): void {
    const task = this.tasks[index];
    if (task) {
      task.done = !task.done;
    }
  }

  // Get remaining tasks (tasks that are not done)
  remainingTasksCount(): number {
    return this.tasks.filter(task => !task.done).length;
  }

  // Get completed tasks (tasks that are done)
  completedTasksCount(): number {
    return this.tasks.filter(task => task.done).length;
  }
}
