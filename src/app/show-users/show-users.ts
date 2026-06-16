import { Component,OnInit} from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-show-users',
  imports: [],
  templateUrl: './show-users.html',
  styleUrl: './show-users.css',
})
export class ShowUsers implements OnInit{
      users:Array<User>=[];
      constructor(private client:HttpClient){

      }
      ngOnInit(): void {
        this.client.get<Array<User>>("http://localhost:5191/api/User")
        .subscribe({
          next:(data)=>{this.users=data;},
          error:(err)=>{alert(JSON.stringify(err))}
        })
      }

}
