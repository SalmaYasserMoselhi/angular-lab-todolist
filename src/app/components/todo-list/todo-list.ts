import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  // @Input decorator - receives todos array from parent
  @Input() todos: Todo[] = [];

  // @Output decorators - emit events to parent
  @Output() deleteTodo = new EventEmitter<number>();
  @Output() toggleComplete = new EventEmitter<number>();

  // Method to emit delete event with index
  onDelete(index: number) {
    this.deleteTodo.emit(index);
  }

  // Method to emit toggle event with index
  onToggle(index: number) {
    this.toggleComplete.emit(index);
  }
}
