import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { TaskService } from '../../services/task-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskDto } from '../../../dto/TaskDto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit{
  private auth = inject(AuthService);
 private taskService = inject(TaskService);
  private router = inject(Router);
  tasks=signal<any>([]);

  ngOnInit() {
    this.loadTasks();
  }
 
  //form
   taskForm = new FormGroup({
    title: new FormControl(''),
    description: new FormControl('')
  });
  //load task
  loadTasks(){
  this.taskService.getTasks().subscribe((data:any)=>{
    this.tasks.set(data)
  })
}
//delete task
deleteTask(id:number){
  this.taskService.deleteTask(id).subscribe(()=>{
    this.loadTasks()
  })
}
//add task
addTask() {

  const dto: TaskDto = {
    title: this.taskForm.value.title!,
    description: this.taskForm.value.description!
  };

  if (!dto.title || !dto.description) {
    alert('Please fill all fields');
    return;
  }

  this.taskService.addTask(dto).subscribe({
    next: () => {
      alert('Task added successfully'); //  success alert
      this.taskForm.reset();
      this.loadTasks();
    },
    error: () => {
      alert('Failed to add task'); //  error alert
    }
  });

}

toggleStatus(task: any) {

  const updatedTask = {
    title: task.title,
    description: task.description,
    isCompleted: !task.isCompleted // toggle true ↔ false
  };

  this.taskService.updateTask(task.id, updatedTask).subscribe({
    next: () => {
      this.loadTasks(); // refresh UI after update
    },
    error: (err) => {
      console.error('Update failed', err);
    }
  });
}


 
//logout
  logout() {
    this.auth.logout();          // remove token
    this.router.navigate(['/login']); //redirect
  }
}
