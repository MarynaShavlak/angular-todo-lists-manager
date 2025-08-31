import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';
import { Observable } from 'rxjs';
import { Notification } from '../../../core/models/notification.model';

@Component({
  selector: 'tl-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit {
  notification$?: Observable<Notification | null>;
  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notification$ = this.notificationService.notification$;
  }
  closeNotification() {
    this.notificationService.clear();
  }
}
