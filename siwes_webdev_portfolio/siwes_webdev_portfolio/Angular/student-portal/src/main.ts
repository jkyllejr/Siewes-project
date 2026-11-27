import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({selector:'app-root',standalone:true,imports:[FormsModule,CommonModule],template:`
<main><h1>Student Portal</h1><p class="muted">Register and manage student records.</p>
<form (ngSubmit)="add()" class="row"><input name="name" [(ngModel)]="name" placeholder="Student name" required><input name="email" [(ngModel)]="email" type="email" placeholder="Email" required><button>Add student</button></form>
<div class="card" *ngFor="let s of students; let i=index"><strong>{{s.name}}</strong><p>{{s.email}}</p><button class="secondary" (click)="edit(i)">Edit</button> <button (click)="remove(i)">Delete</button></div>
</main>`})
export class AppComponent {
 name='';email='';students:{name:string;email:string}[]=[];
 add(){if(this.name.trim()&&this.email.trim()){this.students.push({name:this.name.trim(),email:this.email.trim()});this.name='';this.email='';}}
 edit(i:number){const value=prompt('New student name',this.students[i].name);if(value?.trim())this.students[i].name=value.trim();}
 remove(i:number){this.students.splice(i,1);}
}

bootstrapApplication(AppComponent).catch(err => console.error(err));