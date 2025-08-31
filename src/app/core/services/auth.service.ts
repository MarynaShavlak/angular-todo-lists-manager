import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BaseResponse } from '../models/core.model';
import { ResultCodes } from '../enums/core.enum';
import { Router } from '@angular/router';
import { LoginRequestData, MeResponse } from '../models/auth.model';
import { BehaviorSubject, catchError, EMPTY, Observable } from 'rxjs';
import { BeautyLoggerService } from './beauty-logger.service';
import { NotificationService } from './notification.service';

@Injectable()
export class AuthService {
  private _isAuth = new BehaviorSubject<boolean>(false);
  isAuth$ = this._isAuth.asObservable();

  resolveAuthRequest: Function = () => {};
  authRequest = new Promise(resolve => {
    this.resolveAuthRequest = resolve;
  });
  constructor(
    private http: HttpClient,
    private router: Router,
    private beautyLoggerService: BeautyLoggerService,
    private notificationService: NotificationService
  ) {}

  login(data: Partial<LoginRequestData>) {
    this.http
      .post<BaseResponse<{ userId: number }>>(`${environment.baseUrlNetwork}/auth/login`, data)
      .pipe(catchError(this.errorHandler.bind(this)))
      .subscribe(res => {
        if (res.resultCode === ResultCodes.success) {
          this._isAuth.next(true);
          this.router.navigate(['/todos']);
        } else {
          this.notificationService.handleError(res.messages[0]);
        }
      });
  }

  logout() {
    this.http
      .delete<BaseResponse>(`${environment.baseUrlNetwork}/auth/login`)
      .pipe(catchError(this.errorHandler.bind(this)))
      .subscribe(res => {
        if (res.resultCode === ResultCodes.success) {
          this._isAuth.next(false);
          this.router.navigate(['/login']);
        } else {
          this.notificationService.handleError(res.messages[0]);
        }
      });
  }

  me() {
    return this.http
      .get<MeResponse>(`${environment.baseUrlNetwork}/auth/me`)
      .pipe(catchError(this.errorHandler.bind(this)))
      .subscribe(res => {
        if (res.resultCode === ResultCodes.success) {
          this._isAuth.next(true);
        } else {
          this._isAuth.next(false);
        }
        this.resolveAuthRequest();
      });
  }

  private errorHandler(error: HttpErrorResponse) {
    this.beautyLoggerService.log(error.message, 'error');
    this.notificationService.handleError(error.message);
    return EMPTY;
  }
}
