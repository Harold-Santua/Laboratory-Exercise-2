import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,Product],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  title = 'Computer Parts Store';

  products = [
    { name: 'Processor (CPU)', price: 12500, description: 'Intel Core i5 12th Gen',image: 'I5 CPU.jpg' },
    { name: 'Motherboard', price: 6800, description: 'Gaming Motherboard with WiFi',image: 'MOTHERBOARD.jpg' },
    { name: 'Graphics Card (GPU)', price: 22000, description: 'NVIDIA GTX 1660 6GB',image: 'GRAPHICS CARD.jpg' },
    { name: 'RAM', price: 3500, description: '16GB DDR4 Memory',image: 'RAM.jpg' },
    { name: 'SSD', price: 4200, description: '512GB NVMe SSD',image: 'SSD.jpeg' },
    { name: 'HDD', price: 2800, description: '1TB Storage Drive',image: 'HDD.jpg' },
    { name: 'Power Supply', price: 3900, description: '650W 80+ Bronze PSU',image: 'PSU.jpg'},
    { name: 'Computer Case', price: 4500, description: 'RGB Gaming Case',image: 'CPUCASERGB.jpg' },
    { name: 'CPU Cooler', price: 1800, description: 'Air Cooling System',image: 'CPUCOOLER.jpg' },
    { name: 'Monitor', price: 8500, description: '24-inch Full HD Monitor',image: 'MONITOR.jpg' }
  ];
}