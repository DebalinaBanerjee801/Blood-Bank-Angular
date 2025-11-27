import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-user-name',
  templateUrl: './dynamic-user-name.component.html',
  styleUrls: ['./dynamic-user-name.component.css']
})
export class DynamicUserNameComponent {

  title: string="";
   

  ngOnInit(): void {

    const session_user_name = sessionStorage.getItem('user_name');

    this.title='"{session_user_name}"';

  }

  
  
}
