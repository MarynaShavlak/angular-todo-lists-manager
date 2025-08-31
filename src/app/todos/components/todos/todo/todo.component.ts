import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo, Data, FilterType, DomainTodo } from 'src/app/todos/models/todos.model';
import { TodosService } from 'src/app/todos/services/todos.service';

@Component({
  selector: 'tl-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss', '../../../../app.component.scss'],
})
export class TodoComponent {
  @Input() todo!: DomainTodo;
  @Output() removeTodoEvent = new EventEmitter<string>();
  @Output() editTodoEvent = new EventEmitter<Data>();

  constructor(private todosService: TodosService) {}

  isEditMode = false;
  newTitle = '';

  removeTodoHandler() {
    this.removeTodoEvent.emit(this.todo.id);
  }

  activateEditModeHandler() {
    this.newTitle = this.todo.title;
    this.isEditMode = true;
  }

  editTitleHandler() {
    this.isEditMode = false;
    this.editTodoEvent.emit({ todoId: this.todo.id, title: this.newTitle });
    this.newTitle = '';
  }

  changeFilter(filter: FilterType) {
    this.todosService.changeFilter({ filter, todoId: this.todo.id });
  }
}
