import { Component } from '@angular/core';
import { AuthServiceService } from '../../../../../auth/auth-service.service';
import { Router,  } from '@angular/router';

@Component({
  selector: 'app-dash-board',
  standalone : true,
  imports: [],
  templateUrl: './dash-board.component.html',
  styleUrl: './dash-board.component.css'
})
export class DashBoardComponent {
constructor(private Auth_Service : AuthServiceService , private router:Router){}

}
