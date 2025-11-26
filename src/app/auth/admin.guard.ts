import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../components/services/auth.service';
import { map, take } from 'rxjs/operators';
import { Observable } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // We need to subscribe to the isAdmin$ observable from our AuthService
  return authService.isAdmin$.pipe(
    take(1), // 'take(1)' is important. It takes the first value emitted and then automatically unsubscribes.
    map(isAdmin => {
      if (isAdmin) {
        // If the user is an admin, allow them to access the route
        return true;
      } else {
        // If the user is NOT an admin, block them and redirect them to the main products page.
        console.error('Access denied - Admin only');
        router.navigate(['/products']);
        return false;
      }
    })
  );
};