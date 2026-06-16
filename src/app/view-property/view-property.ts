import { Component } from '@angular/core';
import { Property } from '../models/property';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-view-property',
  imports: [],
  templateUrl: './view-property.html',
  styleUrl: './view-property.css',
})
export class ViewProperty {
    pr:Array<Property>=[];
  constructor(private Client:HttpClient){
  }
  token=localStorage.getItem("token");
  headers=new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  viewHandler() { 
     this.Client.get<Array<Property>>("http://localhost:5099/api/Properties",{headers:this.headers})
    .subscribe({
      next:(data)=>{ this.pr=data;},
      error:(error)=>{alert(JSON.stringify(error))}
    })
}
}
