import { Component } from '@angular/core';
import { AuthServiceService } from '../../../auth/auth-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
constructor(private Auth_Service: AuthServiceService , private router : Router){}
logout(){
  this.Auth_Service.LogOut().subscribe((res) => {
    alert(res.message);
    this.router.navigate(['auth']);
  })
}
}
