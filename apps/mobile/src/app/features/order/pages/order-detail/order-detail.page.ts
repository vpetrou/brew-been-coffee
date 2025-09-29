import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.page.html',
  styleUrls: ['./order-detail.page.scss'],
  standalone: false
})
export class OrderDetailPage implements OnInit {

  orderId: string = '';
  order = {
    id: 1,
    status: 'preparing',
    items: [
      { name: 'Espresso', quantity: 2, price: 3.50 },
      { name: 'Croissant', quantity: 1, price: 4.50 }
    ],
    total: 11.50,
    estimatedTime: '5 min',
    orderTime: new Date(),
    location: 'Downtown Store'
  };

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.orderId = this.route.snapshot.paramMap.get('id') || '';
    // In real app, fetch order details using orderId
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'preparing': return 'warning';
      case 'ready': return 'success';
      case 'completed': return 'medium';
      default: return 'primary';
    }
  }

  onCancelOrder() {
    // Implement order cancellation
    console.log('Cancel order:', this.orderId);
  }
}