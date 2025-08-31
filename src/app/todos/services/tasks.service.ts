import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BeautyLoggerService } from '../../core/services/beauty-logger.service';
import { DomainTask, GetTasksResponse, Task, TaskUpdateData } from '../models/tasks.model';

import { environment } from '../../../environments/environment';
import { BehaviorSubject, catchError, EMPTY, map, Observable, pipe } from 'rxjs';
import { BaseResponse } from '../../core/models/core.model';
import { Data } from '../models/todos.model';
import { TaskData } from '../models/tasks.model';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  tasks$: BehaviorSubject<DomainTask> = new BehaviorSubject<DomainTask>({});

  constructor(
    private http: HttpClient,
    private beautyLoggerService: BeautyLoggerService
  ) {}

  getTasks(todoId: string) {
    this.http
      .get<GetTasksResponse>(`${environment.baseUrlTodo}/todo-lists/${todoId}/tasks`)
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(res => res.items)
      )
      .subscribe(tasks => {
        const stateTasks = this.tasks$.getValue();
        stateTasks[todoId] = tasks;
        this.tasks$.next(stateTasks);
      });
  }

  addTask(data: Data) {
    this.http
      .post<BaseResponse<{ item: Task }>>(
        `${environment.baseUrlTodo}/todo-lists/${data.todoId}/tasks`,
        { title: data.title }
      )
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(res => {
          const newTask = res.data.item;
          const stateTasks = this.tasks$.getValue();
          const newTasks = [newTask, ...stateTasks[data.todoId]];
          stateTasks[data.todoId] = newTasks;
          return stateTasks;
        })
      )

      .subscribe(tasks => {
        this.tasks$.next(tasks);
      });
  }

  deleteTask(data: TaskData) {
    this.http
      .delete<BaseResponse>(
        `${environment.baseUrlTodo}/todo-lists/${data.todoId}/tasks/${data.taskId}`
      )
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(() => {
          const stateTasks = this.tasks$.getValue();
          const tasksForTodoList = stateTasks[data.todoId];
          const filteredTasks = tasksForTodoList.filter(task => task.id !== data.taskId);
          stateTasks[data.todoId] = filteredTasks;
          return stateTasks;
        })
      )
      .subscribe(tasks => {
        this.tasks$.next(tasks);
      });
  }

  updateTask(data: TaskUpdateData) {
    this.http
      .put<BaseResponse>(
        `${environment.baseUrlTodo}/todo-lists/${data.todoId}/tasks/${data.taskId}`,
        data.model
      )
      .pipe(
        catchError(this.errorHandler.bind(this)),
        map(() => {
          const stateTasks = this.tasks$.getValue();
          const tasksForTodoList = stateTasks[data.todoId];
          const updatedTasks = tasksForTodoList.map(task => {
            if (task.id === data.taskId) {
              return { ...task, ...data.model };
            } else {
              return task;
            }
          });
          stateTasks[data.todoId] = updatedTasks;
          return stateTasks;
        })
      )
      .subscribe(tasks => {
        this.tasks$.next(tasks);
      });
  }

  private errorHandler(error: HttpErrorResponse) {
    this.beautyLoggerService.log(error.message, 'error');
    return EMPTY;
  }
}
