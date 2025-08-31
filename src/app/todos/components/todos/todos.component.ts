import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Todo, Data, DomainTodo } from '../../models/todos.model';
import { TodosService } from '../../services/todos.service';

@Component({
  selector: 'tl-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss', '../../../app.component.scss'],
})
export class TodosComponent implements OnInit {
  todos$!: Observable<DomainTodo[]>;
  error = '';
  todoTitle = '';

  constructor(private todosService: TodosService) {}

  ngOnInit(): void {
    this.todos$ = this.todosService.todos$;
    this.getTodos();
  }

  getTodos() {
    this.todosService.getTodos();
  }

  addTodoHandler() {
    this.todosService.addTodo(this.todoTitle);
  }

  removeTodo(todoId: string) {
    this.todosService.deleteTodo(todoId);
  }
  editTodo(data: Data) {
    this.todosService.updateTodoTitle(data);
  }
}
