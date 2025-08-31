import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { firstValueFrom, Observable } from 'rxjs';
import { AuthService } from '../core/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
    // await this.authService.authRequest;
    // const isAuth = this.authService.isAuth;
    // if (!isAuth) {
    //   this.router.navigate(['/login'], {
    //     queryParams: {
    //       isAuth: false,
    //     },
    //   });
    // }
    // return isAuth;
    const isAuth = await firstValueFrom(this.authService.isAuth$);

    if (!isAuth) {
      this.router.navigate(['/login'], {
        queryParams: { isAuth: false },
      });
    }

    return isAuth;
  }
}
