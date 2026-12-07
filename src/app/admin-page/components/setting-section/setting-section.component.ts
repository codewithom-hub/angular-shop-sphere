import { Component } from '@angular/core';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';

@Component({
  selector: 'app-setting-section',
  templateUrl: './setting-section.component.html',
  styleUrl: './setting-section.component.scss'
})
export class SettingSectionComponent {

  constructor(
    private bagService: BagService,
    private wishlistService: WishlistService
  ){}

  clearLocalData(){
    localStorage.clear();

    this.bagService.clearBag();
    this.wishlistService.clearWishlist();
  }
}
