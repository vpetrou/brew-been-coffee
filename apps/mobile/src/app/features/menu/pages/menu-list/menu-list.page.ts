import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.page.html',
  styleUrls: ['./menu-list.page.scss'],
  standalone: false
})
export class MenuListPage implements OnInit {

  categories = ['Drinks', 'Food', 'Desserts'];
  selectedCategory: any = 'Drinks';

  menuItems = {
    'Drinks': [
      { id: 1, name: 'Espresso', price: 3.50, description: 'Rich and bold espresso shot', image: 'assets/images/espresso.jpg' },
      { id: 2, name: 'Latte', price: 5.00, description: 'Smooth espresso with steamed milk', image: 'assets/images/latte.jpg' },
      { id: 3, name: 'Cappuccino', price: 4.50, description: 'Espresso with steamed milk foam', image: 'assets/images/cappuccino.jpg' }
    ],
    'Food': [
      { id: 4, name: 'Croissant', price: 4.50, description: 'Buttery and flaky pastry', image: 'assets/images/croissant.jpg' },
      { id: 5, name: 'Muffin', price: 3.00, description: 'Fresh baked blueberry muffin', image: 'assets/images/muffin.jpg' }
    ],
    'Desserts': [
      { id: 6, name: 'Tiramisu', price: 6.50, description: 'Classic Italian dessert', image: 'assets/images/tiramisu.jpg' }
    ]
  };

  constructor() { }

  ngOnInit() {
  }

  onCategoryChange(category: string) {
    this.selectedCategory = category;
  }

  onItemTap(item: any) {
    console.log('Menu item tapped:', item);
  }

  getCurrentItems() {
    return this.menuItems[this.selectedCategory as keyof typeof this.menuItems] || [];
  }
}