import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MenuListPage } from './pages/menu-list/menu-list.page';
import { MenuItemDetailPage } from './pages/menu-item-detail/menu-item-detail.page';

const routes: Routes = [
  {
    path: '',
    component: MenuListPage
  },
  {
    path: 'item/:id',
    component: MenuItemDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuRoutingModule { }