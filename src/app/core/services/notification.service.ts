import { BehaviorSubject } from 'rxjs';
import { Notification } from '../models/notification.model';

export class NotificationService {
  notification$ = new BehaviorSubject<Notification | null>(null);

  handleError(message: string) {
    this.notification$.next({ severity: 'error', message });
  }
  handleSuccess(message: string) {
    this.notification$.next({ severity: 'success', message });
  }
  handleWarning(message: string) {
    this.notification$.next({ severity: 'warning', message });
  }
  handleInfo(message: string) {
    this.notification$.next({ severity: 'info', message });
  }
  clear() {
    this.notification$.next(null);
  }
}
