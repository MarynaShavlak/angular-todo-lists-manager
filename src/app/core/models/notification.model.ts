import { SeverityType } from './severity.model';

export interface Notification {
  message: string;
  severity: SeverityType;
}
