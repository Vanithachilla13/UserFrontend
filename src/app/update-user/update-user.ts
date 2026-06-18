import { Component } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-update-user',
  imports: [RouterLink,FormsModule],
  templateUrl: './update-user.html',
  styleUrl: './update-user.css',
})
export class UpdateUser {
  u:User=new User();
  m:number=0;
  constructor(private client:HttpClient){
    
  }
  viewHandler(){
    this.client.get(`http://localhost:5191/api/User/${this.m}`)
    .subscribe({
      next:(data)=>{this.u=data;},
      error:(err)=>{alert(JSON.stringify(err))}
    })
  }
  update(){
    this.client.put(`http://localhost:5191/api/User/${this.m}`,this.u)
    .subscribe({
      next:(data)=>{alert(JSON.stringify(data))},
      error:(err)=>{alert(JSON.stringify(err))}
    })
  }
}
