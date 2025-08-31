import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskStatus } from 'src/app/core/enums/taskStatus.enum';
import { Task, TaskData, TaskUpdateData, UpdateTaskModel } from '../../../../../models/tasks.model';

@Component({
  selector: 'tl-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss'],
})
export class TaskComponent {
  @Input() task!: Task;
  @Input() isEven!: boolean;
  @Output() removeTaskEvent = new EventEmitter<TaskData>();
  @Output() changeTaskEvent = new EventEmitter<TaskUpdateData>();

  taskStatusEnum = TaskStatus;
  newTitle = '';
  isEditMode = false;

  removeTaskHandler() {
    this.removeTaskEvent.emit({ todoId: this.task.todoListId, taskId: this.task.id });
  }
  get taskColor(): string {
    return this.isEven ? '#FFF6BD' : '#FFC8DD';
  }

  // changeTaskStatusHandler(event: MouseEvent) {
  //   const newStatus = (event.currentTarget as HTMLInputElement).checked;
  //   this.changeTask({ status: newStatus ? TaskStatus.completed : TaskStatus.active });
  // }
  changeTaskStatusHandler(checked: boolean) {
    this.changeTask({ status: checked ? TaskStatus.completed : TaskStatus.active });
  }

  activateEditModeHandler() {
    this.newTitle = this.task.title;
    this.isEditMode = true;
  }

  editTaskTitleHandler() {
    this.changeTask({ title: this.newTitle });
    this.newTitle = '';
    this.isEditMode = false;
  }

  changeTask(taskPatch: Partial<UpdateTaskModel>) {
    const model: UpdateTaskModel = {
      completed: this.task.completed,
      deadline: this.task.deadline,
      startDate: this.task.startDate,
      description: this.task.description,
      priority: this.task.priority,
      status: this.task.status,
      title: this.task.title,
      ...taskPatch,
    };
    this.changeTaskEvent.emit({ todoId: this.task.todoListId, taskId: this.task.id, model });
  }
}
