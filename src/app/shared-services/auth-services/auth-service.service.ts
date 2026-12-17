import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private adminId = 'dbadmin@shopsphere.com';
  private adminPassKey = 'D32@12BSHSP';
  private storageKey = 'loginStatus';

  private isAdminLoginSubject = new BehaviorSubject<boolean>(
    localStorage.getItem(this.storageKey) === 'true'
  );
  isAdminLogin$ = this.isAdminLoginSubject.asObservable();

  constructor() {  }

  login(email: string, password: string): boolean {
    if (email?.trim() === this.adminId && password === this.adminPassKey) {
      localStorage.setItem(this.storageKey, 'true');
      this.isAdminLoginSubject.next(true);
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return this.isAdminLoginSubject.value;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.isAdminLoginSubject.next(false);
  }
}