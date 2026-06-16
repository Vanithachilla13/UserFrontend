import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  u:User = new User();
  constructor(private client:HttpClient){

  }
  register(){
     this.client.post("http://localhost:5191/api/User/register",this.u)
     .subscribe({next:(data)=>alert(JSON.stringify(data)),
              error:(err)=>alert(JSON.stringify(err))});
  }
}
