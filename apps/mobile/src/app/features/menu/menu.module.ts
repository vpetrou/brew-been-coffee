import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { MenuRoutingModule } from './menu-routing.module';
import { MenuListPage } from './pages/menu-list/menu-list.page';
import { MenuItemDetailPage } from './pages/menu-item-detail/menu-item-detail.page';

@NgModule({
  declarations: [
    MenuListPage,
    MenuItemDetailPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuRoutingModule
  ]
})
export class MenuModule { }