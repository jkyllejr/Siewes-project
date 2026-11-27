import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({selector:'app-root',standalone:true,imports:[FormsModule,CommonModule],template:`
<main><h1>Task Management</h1><form class="row" (ngSubmit)="add()"><input name="task" [(ngModel)]="task" placeholder="New task" required><button>Add task</button></form>
<div class="card" *ngFor="let item of tasks;let i=index"><label><input type="checkbox" [(ngModel)]="item.done" [name]="'done'+i"> <span [style.textDecoration]="item.done?'line-through':'none'">{{item.title}}</span></label><button (click)="remove(i)">Delete</button></div>
<p class="muted">{{remaining}} task(s) remaining</p></main>`})
export class AppComponent {
 task='';tasks:{title:string;done:boolean}[]=[];
 add(){if(this.task.trim()){this.tasks.push({title:this.task.trim(),done:false});this.task='';}}
 remove(i:number){this.tasks.splice(i,1);}
 get remaining(){return this.tasks.filter(t=>!t.done).length;}
}

bootstrapApplication(AppComponent).catch(err => console.error(err));