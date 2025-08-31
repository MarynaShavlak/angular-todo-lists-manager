import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from './components/navigation/navigation.component';
import { RouterLinkActive, RouterModule } from '@angular/router';
import { CheckboxComponent } from './components/checkbox/checkbox.component';
import { HeaderComponent } from './components/header/header.component';

import { NotificationComponent } from './components/notification/notification.component';

@NgModule({
  declarations: [NavigationComponent, CheckboxComponent, HeaderComponent, NotificationComponent],
  imports: [CommonModule, RouterLinkActive, RouterModule],
  exports: [NavigationComponent, CheckboxComponent, HeaderComponent, NotificationComponent],
})
export class SharedModule {}
