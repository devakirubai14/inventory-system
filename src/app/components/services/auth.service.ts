import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map } from 'rxjs';
import { User } from '../models/user';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/v1'; // Base API URL

  // BehaviorSubjects to hold the current authentication state
  private authHeader = new BehaviorSubject<string | null>(null);
  private currentUser = new BehaviorSubject<User | null>(null);

  // Expose state as observables for components to subscribe to
  public currentUser$ = this.currentUser.asObservable();
  public isAdmin$: Observable<boolean>;


  constructor(private http: HttpClient) {
    // Check localStorage for saved data when the app loads
    const savedHeader = localStorage.getItem('authHeader')
    const savedUser = localStorage.getItem('user');
    if (savedHeader && savedUser) {
      this.authHeader.next(savedHeader);
      this.currentUser.next(JSON.parse(savedUser));
    }
    // Create the isAdmin$ observable based on the current user's role
    this.isAdmin$ = this.currentUser$.pipe(
      tap(user => console.log('Current user for isAdmin check:', user)),// For debugging
      map(user => user?.role == 'ROLE_ADMIN')
    );
   }

  // This method sends the user data to your backend API
  register(user: User): Observable<any>{
    // We expect the backend to return plain text ("User registered successfully!"), so we set responseType to 'text'.
    return this.http.post(`${this.apiUrl}/register`, user, { responseType: 'text' });
  }
  //login
  login(username: string, password: string): Observable<any>{
    // 1. Create the 'Basic' authentication header by encoding the credentials
    const headerValue = 'Basic ' + btoa(username + ':' + password);
    const headers = new HttpHeaders({ Authorization: headerValue });

   // We now fetch the user's details upon successful login
   return this.http.get<User>(`${this.apiUrl}/users/me`, { headers }).pipe(
    tap((user) => {
      // If login succeeds, store the user and the auth header
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('authHeader', headerValue);

      // Update the BehaviorSubjects to notify the app of the state change
      this.currentUser.next(user);
      this.authHeader.next(headerValue);
      })
    );
  }
  //logout method
  logout(): void{
    localStorage.removeItem('user');
    localStorage.removeItem('authHeader');
    this.currentUser.next(null);
    this.authHeader.next(null);
  }

  // --- HELPER METHODS ---
  getAuthHeader(): string | null {
    return this.authHeader.getValue();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user'); // A more reliable check
  }
}
