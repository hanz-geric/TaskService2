import { Component } from '@angular/core';
import { TaskService } from '../service/service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskForm {

  taskTitle: string = '';
  taskDescription: string = '';

  constructor(private taskService: TaskService) { }

  addTask() {
    this.taskService.addTask({ title: this.taskTitle, description: this.taskDescription });
    this.taskTitle = '';
    this.taskDescription = '';
  }

}
