import { Component } from '@angular/core';
import { TaskService, Task } from '../service/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskList {
  tasks: Task[] = [];
  remainingTasks: number = 0;
  completedTasks: number = 0;

  constructor(private taskService: TaskService) {
    this.updateTaskCounts();
  }

  // Update the task list and counts
  updateTaskCounts(): void {
    this.tasks = this.taskService.getTasks();
    this.remainingTasks = this.taskService.remainingTasksCount();
    this.completedTasks = this.taskService.completedTasksCount();
  }

  // Delete a task by index
  deleteTask(index: number): void {
    this.taskService.removeTask(index);
    this.updateTaskCounts();
  }

  // Toggle the "done" status of a task
  toggleTaskDone(index: number): void {
    this.taskService.toggleTaskDone(index);
    this.updateTaskCounts();
  }

  // Check if a task is done (used for checkbox)
  isTaskDone(index: number): boolean {
    return this.tasks[index]?.done ?? false;
  }
}
