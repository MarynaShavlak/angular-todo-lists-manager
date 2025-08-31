import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'tl-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss', '../../../app.component.scss'],
})
export class NavigationComponent {
  isAuth$: Observable<boolean>;

  constructor(private authService: AuthService) {
    this.isAuth$ = this.authService.isAuth$;
  }
}
