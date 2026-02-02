import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css',
})
export class TodoInput {
  todoText: string = '';

  @Output() addTodo = new EventEmitter<string>();

  onAddTodo() {
    if (this.todoText.trim()) {
      this.addTodo.emit(this.todoText);
      this.todoText = '';
    }
  }
}
