import { Component } from '@angular/core';
import { AuthServiceService } from '../../../auth/auth-service.service';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-head-admin',
  imports: [RouterLink,RouterLinkActive,RouterOutlet],
  templateUrl: './head-admin.component.html',
  styleUrl: './head-admin.component.css'
})
export class HeadAdminComponent {
constructor(private Auth_Service: AuthServiceService,private router : Router){}
  logout(){
    
    this.Auth_Service.LogOut().subscribe((res) => {
      debugger
      alert(res.message);
      this.router.navigate(['/auth']);
    })
  }

}
