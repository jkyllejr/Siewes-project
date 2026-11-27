import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({selector:'app-root',standalone:true,imports:[CommonModule],template:`
<main><h1>Mini Shop</h1><p class="muted">A small product catalogue and shopping cart demo.</p>
<div class="grid"><article class="card" *ngFor="let p of products"><h3>{{p.name}}</h3><p>₦{{p.price}}</p><button (click)="add(p)">Add to cart</button></article></div>
<h2>Cart ({{cart.length}} items)</h2><ul><li *ngFor="let p of cart">{{p.name}} — ₦{{p.price}}</li></ul><strong>Total: ₦{{total}}</strong><p><button class="secondary" (click)="cart=[]">Clear cart</button></p></main>`})
export class AppComponent {
 products={name:string;price:number}[]=[{name:'Notebook',price:2500},{name:'Backpack',price:12000},{name:'Headphones',price:8500},{name:'Water bottle',price:3000}];
 cart:{name:string;price:number}[]=[];
 add(p:{name:string;price:number}){this.cart.push(p);}
 get total(){return this.cart.reduce((sum,p)=>sum+p.price,0);}
}

bootstrapApplication(AppComponent).catch(err => console.error(err));