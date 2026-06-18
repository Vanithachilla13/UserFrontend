import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserLogin } from '../models/UserLogin';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   l:UserLogin = new UserLogin();
   result:any;
   constructor(private client:HttpClient){
       

   }
   login(){
     this.client.post("http://localhost:5191/api/User/login",this.l)
     .subscribe(res=>{this.result = res;
                      alert(JSON.stringify(this.result));
               localStorage.setItem("token",this.result.token);})
                 
  }
}
