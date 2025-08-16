import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todoslist } from './todoslist/todoslist';

type Todo = {
  id:number,
  task: string,
  description: string,
}

@Component({
  selector: 'app-root',
  imports: [Todoslist],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-learning');
  todos: Todo[] = JSON.parse(localStorage.getItem('todos') || '[]') as Todo[];
  task = "";
  description = "";


  handleToDoAdd(){
      if(this.task.trim() === '' || this.description.trim() === '') return;
      const newTodo:Todo = {id:this.todos.length+1,task:this.task,description:this.description}
      this.todos.push(newTodo);
      localStorage.setItem("todos",JSON.stringify(this.todos));
      this.task="";
      this.description="";
  }
  setTitle(event: Event){
    this.task = (event.target as HTMLInputElement).value;
    console.log(this.task);
  }
  setDescription(event: Event){
    this.description = (event.target as HTMLInputElement).value;
    console.log(this.description);
  }
  handleDelete(id: number){
    this.todos = this.todos.filter(t => t.id !== id);
    localStorage.setItem('todos',JSON.stringify(this.todos));
  }
}
