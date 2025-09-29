import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.page.html',
  styleUrls: ['./order-list.page.scss'],
  standalone: false
})
export class OrderListPage implements OnInit {

  orders = [
    { id: 1, status: 'preparing', items: ['Espresso', 'Croissant'], total: 8.50, estimatedTime: '5 min' },
    { id: 2, status: 'ready', items: ['Latte', 'Muffin'], total: 12.00, estimatedTime: 'Ready' },
    { id: 3, status: 'completed', items: ['Cappuccino'], total: 5.50, estimatedTime: 'Completed' }
  ];

  constructor() { }

  ngOnInit() {
  }

  onOrderTap(order: any) {
    // Navigate to order detail
    console.log('Order tapped:', order);
  }

  onCreateOrder() {
    // Navigate to create order
    console.log('Create new order');
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'preparing': return 'warning';
      case 'ready': return 'success';
      case 'completed': return 'medium';
      default: return 'primary';
    }
  }
}