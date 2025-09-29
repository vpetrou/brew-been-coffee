import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu-item-detail',
  templateUrl: './menu-item-detail.page.html',
  styleUrls: ['./menu-item-detail.page.scss'],
  standalone: false
})
export class MenuItemDetailPage implements OnInit {

  itemId: string = '';
  item = {
    id: 1,
    name: 'Espresso',
    price: 3.50,
    description: 'Rich and bold espresso shot made from premium coffee beans',
    image: 'assets/images/espresso.jpg',
    ingredients: ['Espresso beans', 'Water'],
    sizes: ['Small', 'Medium', 'Large'],
    selectedSize: 'Medium'
  };

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.itemId = this.route.snapshot.paramMap.get('id') || '';
    // In real app, fetch item details using itemId
  }

  onSizeChange(size: string) {
    this.item.selectedSize = size;
  }

  onAddToOrder() {
    console.log('Add to order:', this.item);
  }
}