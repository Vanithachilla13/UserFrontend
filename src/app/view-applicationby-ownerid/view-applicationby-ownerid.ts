import { Component } from '@angular/core';
import { GetApplication } from '../models/get-application';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-applicationby-ownerid',
  imports: [FormsModule],
  templateUrl: './view-applicationby-ownerid.html',
  styleUrl: './view-applicationby-ownerid.css',
})
export class ViewApplicationbyOwnerid {
 
  v:GetApplication=new GetApplication();
  applications:Array<GetApplication>=[];
  constructor(private Client:HttpClient){
  }
  token=localStorage.getItem("token");
  headers=new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  viewHandler() { 
     this.Client.get<Array<GetApplication>>(`http://localhost:5091/api/RentalApplications`,{headers:this.headers})
    .subscribe({
      next:(data)=>{ this.applications=data;},
      error:(error)=>{alert(JSON.stringify(error))}
    })
}
}
