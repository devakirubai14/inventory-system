import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  isAdmin$: Observable<boolean>; // Observable to check for admin role

  constructor(
    private productService: ProductService,
    private authService: AuthService
  ) {
    // Get the isAdmin observable from the AuthService
    this.isAdmin$ = this.authService.isAdmin$;
  }

  // ngOnInit is a lifecycle hook that runs when the component is initialized
  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(id: number): void {
    // A simple confirmation dialog before deleting
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          // On success, filter the deleted product out of the local array for a fast UI update
          this.products = this.products.filter(p => p.id !== id);
        },
        error: (err) => {
          console.error('Failed to delete product', err);
        }
      });
    }
  }
}