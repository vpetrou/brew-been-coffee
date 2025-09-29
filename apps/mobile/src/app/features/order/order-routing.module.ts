import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderListPage } from './pages/order-list/order-list.page';
import { OrderDetailPage } from './pages/order-detail/order-detail.page';
import { CreateOrderPage } from './pages/create-order/create-order.page';

const routes: Routes = [
  {
    path: '',
    component: OrderListPage
  },
  {
    path: 'detail/:id',
    component: OrderDetailPage
  },
  {
    path: 'create',
    component: CreateOrderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }