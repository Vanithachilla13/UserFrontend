import { Component } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-profile',
  imports: [FormsModule,CommonModule],
  templateUrl: './view-profile.html',
  styleUrl: './view-profile.css',
})
export class ViewProfile {
  m:number=0;
  pr:User=new User();
  constructor(private Client:HttpClient){
  }
 
  viewHandler() { 
    this.Client.get(`http://localhost:5191/api/User/${this.m}`)
    .subscribe({
      next:(data)=>{ this.pr=data;},
      error:(error)=>{alert(JSON.stringify(error))}
    })
}

}
