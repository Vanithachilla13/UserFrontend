import { Component } from '@angular/core';
import { GetApplication } from '../models/get-application';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-rentalapplication',
  imports: [FormsModule,CommonModule],
  templateUrl: './view-rentalapplication.html',
  styleUrl: './view-rentalapplication.css',
})
export class ViewRentalapplication {
  m:number=0;
  pr:GetApplication=new GetApplication();
  constructor(private Client:HttpClient){
  }
  token=localStorage.getItem("token");
  headers=new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  viewHandler() { 
     this.Client.get(`http://localhost:5091/api/RentalApplications/${this.m}`,{headers:this.headers})
    .subscribe({
      next:(data)=>{ this.pr=data;},
      error:(error)=>{alert(JSON.stringify(error))}
    })
}
}
