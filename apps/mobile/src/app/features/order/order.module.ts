import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { OrderRoutingModule } from './order-routing.module';
import { OrderListPage } from './pages/order-list/order-list.page';
import { OrderDetailPage } from './pages/order-detail/order-detail.page';
import { CreateOrderPage } from './pages/create-order/create-order.page';

@NgModule({
  declarations: [
    OrderListPage,
    OrderDetailPage,
    CreateOrderPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderRoutingModule
  ]
})
export class OrderModule { }