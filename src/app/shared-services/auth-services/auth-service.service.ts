import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private adminId = 'DBadmin@shopsphere.com';
  private adminPassKey = 'D32@12BSHSP';
  private storageKey = 'loginStatus';

  private isAdminLoginSubject = new BehaviorSubject<boolean>(false);
  isAdminLogin$ = this.isAdminLoginSubject.asObservable();

  constructor() {
    const storedData = localStorage.getItem(this.storageKey);
    this.isAdminLoginSubject.next(storedData === 'true');
  }

  login(email: string, password: string): boolean {
    if (email?.trim().toLowerCase() === this.adminId.toLowerCase() && password === this.adminPassKey) {
      this.isAdminLoginSubject.next(true);
      localStorage.setItem(this.storageKey, 'true');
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