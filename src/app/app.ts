import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'

  
})
export class App {
  protected readonly title = signal('wishlist');

  newItem: string = '';
  wishlist:string[] = [];

  constructor(){
    this.loadWishlist();
  }

  addItem() {
    if (this.newItem.trim()){
      this.wishlist.push(this.newItem.trim());
      this.newItem = '';
      this.saveWishlist();
    }
  }

  deleteItem(index: number) {
    this.wishlist.splice(index, 1);
    this.saveWishlist();
  }

  saveWishlist(){
    localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
  }

  loadWishlist() {
    const stored = localStorage.getItem('wishlist');
    if (stored) {
      this.wishlist = JSON.parse(stored);
    }
  }
}




