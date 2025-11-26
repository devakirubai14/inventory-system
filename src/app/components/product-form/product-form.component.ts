import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router'; // Import ActivatedRoute
import { CommonModule } from '@angular/common';

import { ProductService } from '../services/product.service';
import { CategoryService } from '../services/category.service';
import { SupplierService } from '../services/supplier.service';
import { Category } from '../models/category';
import { Supplier } from '../models/supplier';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  suppliers: Supplier[] = [];
  isEditMode = false; // Flag to track if we are editing or creating
  currentProductId: number | null = null; // To store the ID of the product being edited

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private supplierService: SupplierService,
    private router: Router,
    private route: ActivatedRoute // Inject ActivatedRoute to read URL parameters
  ) {
    // Form structure remains the same
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      quantity: ['', [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required],
      supplierId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategoriesAndSuppliers();

    // Check the route for an 'id' parameter
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        // If an ID exists, we are in edit mode
        this.isEditMode = true;
        this.currentProductId = +id; // The '+' converts the string 'id' to a number
        this.loadProductForEdit(this.currentProductId);
      }
    });
  }

  loadCategoriesAndSuppliers(): void {
    this.categoryService.getCategories().subscribe(data => this.categories = data);
    this.supplierService.getSuppliers().subscribe(data => this.suppliers = data);
  }

  loadProductForEdit(id: number): void {
    this.productService.getProductById(id).subscribe(product => {
      // Use patchValue to pre-fill the form with the product's data
      this.productForm.patchValue({
        name: product.name,
        description: product.description,
        price: product.price,
        quantity: product.quantity,
        categoryId: product.category.id,
        supplierId: product.supplier.id
      });
    });
  }

  onSubmit(): void {
    if (!this.productForm.valid) {
      return; // If form is invalid, do nothing
    }

    const formValue = this.productForm.value;
    const productData: Product = {
      name: formValue.name,
      description: formValue.description,
      price: formValue.price,
      quantity: formValue.quantity,
      category: { id: formValue.categoryId },
      supplier: { id: formValue.supplierId }
    };

    if (this.isEditMode && this.currentProductId) {
      // If in edit mode, call the update service method
      this.productService.updateProduct(this.currentProductId, productData).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => console.error('Failed to update product', err)
      });
    } else {
      // If in create mode, call the create service method
      this.productService.createProduct(productData).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => console.error('Failed to create product', err)
      });
    }
  }
}