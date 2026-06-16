import { Component } from '@angular/core';
import { Rental } from '../models/rental';
import { GetApplication } from '../models/get-application';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-application',
  imports: [FormsModule],
  templateUrl: './delete-application.html',
  styleUrl: './delete-application.css',
})
export class DeleteApplication {
  d:GetApplication=new GetApplication();
  m:number=0;
  constructor(private client:HttpClient){

  }
  token=localStorage.getItem("token");
  headers=new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  delete(){
    this.client.delete(`http://localhost:5091/api/RentalApplications/${this.m}`,{headers:this.headers})
    .subscribe({next:(data)=>{alert(JSON.stringify(data));},
                error:(err)=>{alert(JSON.stringify(err));}})
  }
}
