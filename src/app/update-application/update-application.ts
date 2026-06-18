import { Component } from '@angular/core';
import { GetApplication } from '../models/get-application';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-application',
  imports: [FormsModule],
  templateUrl: './update-application.html',
  styleUrl: './update-application.css',
})
export class UpdateApplication {
  u:GetApplication=new GetApplication();
  m:number=0;
  constructor(private client:HttpClient){

  }
  token = localStorage.getItem("token");
  headers=new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  
  update(){
     this.client.put(`http://localhost:5091/api/RentalApplications/${this.m}`,{headers:this.headers})
     .subscribe({next:(data)=>{JSON.stringify(data)},
                 error:(err)=>{JSON.stringify(err)}})
  }
}
