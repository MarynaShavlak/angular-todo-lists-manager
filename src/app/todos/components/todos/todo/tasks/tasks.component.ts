import { Component, Input, OnInit } from '@angular/core';
import { TasksService } from '../../../../services/tasks.service';
import { combineLatest, map, Observable } from 'rxjs';
import { Task, TaskData, TaskUpdateData } from '../../../../models/tasks.model';
import { TodosService } from '../../../../services/todos.service';
import { TaskStatus } from '../../../../../core/enums/taskStatus.enum';

@Component({
  selector: 'tl-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss', '../../../../../app.component.scss'],
})
export class TasksComponent implements OnInit {
  @Input() todoId!: string;

  taskTitle = '';
  tasks$?: Observable<Task[]>;
  constructor(
    private tasksService: TasksService,
    private todosService: TodosService
  ) {}

  ngOnInit(): void {
    // subscribe
    // this.tasks$ = this.tasksService.tasks$.pipe(
    //   map(tasks => {
    //     return tasks[this.todoId];
    //   })
    // );
    this.tasks$ = combineLatest([this.tasksService.tasks$, this.todosService.todos$]).pipe(
      map(res => {
        const tasks = res[0];
        let tasksForCurrentTodo = tasks[this.todoId];
        const currentTodolist = res[1].find(tl => tl.id === this.todoId);
        if (currentTodolist?.filter === 'completed') {
          tasksForCurrentTodo = tasksForCurrentTodo.filter(
            task => task.status === TaskStatus.completed
          );
        }
        if (currentTodolist?.filter === 'active') {
          tasksForCurrentTodo = tasksForCurrentTodo.filter(
            task => task.status === TaskStatus.active
          );
        }
        return tasksForCurrentTodo;
      })
    );

    this.tasksService.getTasks(this.todoId);
  }
  addTaskHandler() {
    this.tasksService.addTask({ title: this.taskTitle, todoId: this.todoId });
    this.taskTitle = '';
  }

  removeTask(data: TaskData) {
    this.tasksService.deleteTask(data);
  }

  changeTask(data: TaskUpdateData) {
    this.tasksService.updateTask(data);
  }
}
