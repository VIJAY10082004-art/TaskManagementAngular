import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TaskDto } from '../../dto/TaskDto';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiurl='https://localhost:7155/api/Task';
  private http=inject(HttpClient);
  //getmethod
  getTasks() {
    return this.http.get(this.apiurl);
  }
  //postmethod
  addTask(task: TaskDto) {
    return this.http.post(this.apiurl, task);
  }
  //deletemethod
  deleteTask(id: number) {
    return this.http.delete(`${this.apiurl}/${id}`);
  }
  //putmethod
  updateTask(id: number, task: TaskDto) {
    return this.http.put(`${this.apiurl}/${id}`, task);
  }



  
  
}
