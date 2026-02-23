import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product {

  title = 'Computer Parts Store';

  // CART STORAGE
  cart: any[] = [];

  // TOTAL PRICE
  totalPrice: number = 0;

  products = [
    { name: 'Processor (CPU)', price: 12500, description: 'Intel Core i5 12th Gen', image: 'I5 CPU.jpg', stock: 10 },
    { name: 'Motherboard', price: 6800, description: 'Gaming Motherboard with WiFi', image: 'MOTHERBOARD.jpg', stock: 10 },
    { name: 'Graphics Card (GPU)', price: 22000, description: 'NVIDIA GTX 1660 6GB', image: 'GRAPHICS CARD.jpg', stock: 10 },
    { name: 'RAM', price: 3500, description: '16GB DDR4 Memory', image: 'RAM.jpg', stock: 10 },
    { name: 'SSD', price: 4200, description: '512GB NVMe SSD', image: 'SSD.jpeg', stock: 10 },
    { name: 'HDD', price: 2800, description: '1TB Storage Drive', image: 'HDD.jpg', stock: 10 },
    { name: 'Power Supply', price: 3900, description: '650W 80+ Bronze PSU', image: 'PSU.jpg', stock: 10 },
    { name: 'Computer Case', price: 4500, description: 'RGB Gaming Case', image: 'CPUCASERGB.jpg', stock: 10 },
    { name: 'CPU Cooler', price: 1800, description: 'Air Cooling System', image: 'CPUCOOLER.jpg', stock: 10 },
    { name: 'Monitor', price: 8500, description: '24-inch Full HD Monitor', image: 'MONITOR.jpg', stock: 10 }
  ];

  // ADD TO CART
  addToCart(product: any) {
    console.log("Clicked:", product.name);

    if (product.stock > 0) {
      product.stock--;

      // force Angular change detection
      this.cart = [...this.cart, product];

      this.computeTotal();

      // debug confirmation
      alert("Total: ₱" + this.totalPrice);
    }
  }

  // COMPUTE TOTAL PRICE (stronger version)
  computeTotal() {
    let total = 0;

    for (let item of this.cart) {
      total += item.price;
    }

    this.totalPrice = total;
  }
}