import { Component, OnInit } from '@angular/core';
import { UsersService } from 'src/app/users/services/users.service';
import { Observable, finalize } from 'rxjs';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { User } from '../../models/users.model';

@Component({
  selector: 'tl-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements OnInit {
  users$!: Observable<User[]>;

  constructor(
    private usersService: UsersService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // const page = Number(this.route.snapshot.queryParamMap.get('page'));
    // const currentPage = page ? page : 1;
    // this.getUsers(currentPage);

    // Для того щоб слідкувати за змінами у параметрах url-рядка
    this.route.queryParams.subscribe((params: Params) => {
      this.getUsers(params['page'] ? params['page'] : 1);
    });
  }

  getUsers(page: number) {
    this.users$ = this.usersService.getUsers(page);
  }

  showNextUsersHandler() {
    const page = Number(this.route.snapshot.queryParamMap.get('page'));
    const nextPage = page ? page + 1 : 2;
    // Varinat 1
    // this.router.navigateByUrl(`/users?page=${nextPage}`).then(() => this.getUsers(nextPage));

    // Variant 2
    this.router.navigate(['/users'], {
      queryParams: {
        page: nextPage,
      },
    });
    // .then(() => this.getUsers(nextPage));
  }
}
