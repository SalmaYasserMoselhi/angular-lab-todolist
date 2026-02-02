import { Component } from '@angular/core';
import { TodoInput } from './components/todo-input/todo-input';
import { TodoList } from './components/todo-list/todo-list';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoInput, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todos: Todo[] = [];

  addTodo(text: string) {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    this.todos.push(newTodo);
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  toggleComplete(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }
}
