import { Component } from '@angular/core';
import { Rental } from '../models/rental';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Token } from '@angular/compiler';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-rentalapplication',
  imports: [FormsModule,],
  templateUrl: './add-rentalapplication.html',
  styleUrl: './add-rentalapplication.css',
})
export class AddRentalapplication {
   m:number=0;
  n:Rental=new Rental();
  constructor(private client:HttpClient){}
  token=localStorage.getItem("token");
  headers = new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
 
  rentalHandler(){
  
    this.client.post(`http://localhost:5091/api/RentalApplications/apply/${this.m}`,this.n,{headers:this.headers})
    .subscribe({next:(data)=>alert(JSON.stringify(data)),
               error:(err)=>alert(JSON.stringify(err))
    });
  }
}
