import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { authGuard } from './auth/auth.guard';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { adminGuard } from './auth/admin.guard';
import { CategoryManagementComponent } from './components/category-management/category-management.component';

export const routes: Routes = [
    // This rule tells Angular:
    // "When the URL is 'http://localhost:4200/register', load the RegisterComponent."
    { path: 'login', component: LoginComponent},
    { path: 'register', component: RegisterComponent},

    // Routes that use the main layout and are protected by the auth guard
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard], // Protect all child routes
        children: [
        { path: 'products', component: ProductListComponent },
        { path: 'products/new', component: ProductFormComponent, canActivate: [adminGuard] },
        { path: 'products/edit/:id', component: ProductFormComponent, canActivate: [adminGuard] },
        { path: 'manage/categories', component: CategoryManagementComponent, canActivate: [adminGuard] },

        // Default route for logged-in users
        { path: '', redirectTo: 'products', pathMatch: 'full' }
        
        ]
    },

    { path: '**', redirectTo: 'login' }
];
