import { Component } from '@angular/core';
declare var $: any;

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  ngOnInit(): void {
    $(document).ready(function() {
      $('#tbl_ex').DataTable(); // Initialize DataTable
    });
  }
  
}
