import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/api';

  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$: Observable<any> = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  /* ================= LOAD USER ================= */
  private loadUserFromStorage() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  /* ================= LOGIN ================= */
  async login(email: string, password: string): Promise<any> {
    const response: any = await firstValueFrom(
      this.http.post(`${this.apiUrl}/login`, { email, password })
    );
 console.log(response);
 
    localStorage.setItem('currentUser', JSON.stringify(response));
    localStorage.setItem('userId', response.user.id);
    localStorage.setItem('userRole', response.user.role);
    

    this.currentUserSubject.next(response);
    return response;
  }

  /* ================= REGISTER ================= */
  async register(employeeData: any): Promise<any> {
    return await firstValueFrom(
      this.http.post(`${this.apiUrl}/register`, employeeData)
    );
  }

  /* ================= LOGOUT ================= */
  async logout(): Promise<void> {
    await firstValueFrom(this.http.post(`${this.apiUrl}/logout`, {}));

    localStorage.clear();
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  /* ================= AUTH HEADERS ================= */
  getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-user-id': localStorage.getItem('userId') || '',
      'x-user-role': localStorage.getItem('userRole') || ''
    });
  }

  /* ================= CURRENT USER ================= */
  getCurrentUser() {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  isAdmin(): boolean {
    return this.getCurrentUser()?.user?.role === 'admin';
  }
}
