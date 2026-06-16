import { Component } from '@angular/core';
import { Property } from '../models/property';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-property',
  imports: [FormsModule],
  templateUrl: './add-property.html',
  styleUrl: './add-property.css',
})
export class AddProperty {
  p:Property=new Property();
constructor(private client:HttpClient){
 }
 token=localStorage.getItem("token");
headers=new HttpHeaders({
  'Authorization':'Bearer '+this.token
})
 addproperty(){
  this.client.post("http://localhost:5099/api/Properties",this.p,{headers:this.headers})
  .subscribe({
    next: (data) => alert(JSON.stringify(data)),
    error: (error) => alert(JSON.stringify(error))
  });
  

 
 }
}
