import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BagService } from '../shared-services/bag-services/bag.service';
import { Bag } from '../models/bag.model';
import { WishlistService } from '../shared-services/wishlist-services/wishlist.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { ProductServiceService } from '../shared-services/product-services/product-service.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LoginDialogComponent } from '../admin-login-dialog/login-dialog/login-dialog.component';
import { AuthServiceService } from '../shared-services/auth-services/auth-service.service';


@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [
    MatIconModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule
  ]
})
export class HeaderComponent implements OnInit {

  bagItemList: Bag[] = [];
  bagCount: number = 0;
  wishlistCount: number = 0;
  searchValue = new FormControl('');
  isAdminLoggedIn?:boolean;

  constructor(
    private route: Router, 
    private bagData: BagService,
    private wishlistData: WishlistService,
    private productService: ProductServiceService,
    private authService: AuthServiceService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.bagItemList = this.bagData.bagList

    this.bagData.bagCount$.subscribe(count => {
      this.bagCount = count;
    })

    this.wishlistData.wishlistCount$.subscribe( count =>{
      this.wishlistCount =  count;
    })

    this.authService.isAdminLogin$.subscribe( logged => {
      this.isAdminLoggedIn = logged;
    })
  }

  isUrlActive(routePath: string): boolean {
    if (routePath === '/' || routePath === '') {
      return this.route.url === '/';
    }
    return this.route.url.startsWith(routePath);
  }

  searchProduct(params:any){
    this.productService.productName(params);
    this.route.navigate(['product']);
    this.searchValue.reset('');
  }

  openAdminLogin(){
    if(this.authService.isLoggedIn()){
      this.goToAdmin();
      return;
    }
    const dialogRef = this.dialog.open(LoginDialogComponent,{
      disableClose: true
    });

    dialogRef.afterClosed().subscribe( status =>{
      if(status){
        this.goToAdmin()
      }
    })
  }
  
  logoutAdmin(){
    this.authService.logout();
    this.goToHome();
  }

  // naviagtion methods
  goToHome() {
    this.route.navigate([''])
  }

  goToProducts() {
    this.route.navigate(['product'])
  }

  goToAdmin() {
    this.route.navigate(['admin'])
  }

  goToBag() {
    this.route.navigate(['bag'])
  }

  goToWishlist() {
    this.route.navigate(['wishlist'])
  }
}
