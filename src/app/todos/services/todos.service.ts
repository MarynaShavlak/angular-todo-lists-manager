import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, EMPTY, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BeautyLoggerService } from '../../core/services/beauty-logger.service';
import { Todo, Data, DomainTodo, FilterType, FilterData } from '../models/todos.model';
import { BaseResponse } from 'src/app/core/models/core.model';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  todos$: BehaviorSubject<DomainTodo[]> = new BehaviorSubject<DomainTodo[]>([]); // we hold data here

  constructor(
    private http: HttpClient,
    private beautyLoggerService: BeautyLoggerService
  ) {}

  getTodos() {
    this.http
      .get<Todo[]>(`${environment.baseUrlTodo}/todo-lists`)
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map((todos: Todo[]) => {
          const newTodos: DomainTodo[] = todos.map(tl => ({ ...tl, filter: 'all' }));
          return newTodos;
        })
      ) // in order not to lose context
      .subscribe((todos: DomainTodo[]) => {
        this.todos$.next(todos);
      });
  }

  addTodo(title: string) {
    this.http
      .post<BaseResponse<{ item: Todo }>>(`${environment.baseUrlTodo}/todo-lists`, { title })
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(res => {
          const newTodo: DomainTodo = { ...res.data.item, filter: 'all' };
          const stateTodos = this.todos$.getValue();
          return [newTodo, ...stateTodos];
        })
      )
      .subscribe((todos: DomainTodo[]) => {
        this.todos$.next(todos);
      });
  }

  deleteTodo(todoId: string) {
    this.http
      .delete<BaseResponse>(`${environment.baseUrlTodo}/todo-lists/${todoId}`)
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(() => {
          return this.todos$.getValue().filter(tl => tl.id !== todoId);
        })
      )
      .subscribe(todos => {
        this.todos$.next(todos);
      });
  }
  updateTodoTitle(data: Data) {
    this.http
      .put<BaseResponse>(`${environment.baseUrlTodo}/todo-lists/${data.todoId}`, {
        title: data.title,
      })
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(() => {
          return this.todos$.getValue().map(tl => {
            if (tl.id === data.todoId) {
              return { ...tl, title: data.title };
            } else {
              return tl;
            }
          });
        })
      )
      .subscribe(todos => {
        this.todos$.next(todos);
      });
  }

  changeFilter(data: FilterData) {
    const stateTodos = this.todos$.getValue();
    const newTodos = stateTodos.map(tl => {
      if (tl.id === data.todoId) {
        return { ...tl, filter: data.filter };
      } else {
        return tl;
      }
    });
    this.todos$.next(newTodos);
    console.log(this.todos$.getValue());
  }

  private errorHandler(error: HttpErrorResponse) {
    // тут поток продовжує йти
    this.beautyLoggerService.log(error.message, 'error');
    return EMPTY; // БО catchError у нашому випадку  не повертає потік
  }
}
