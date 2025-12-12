import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { UserLogin } from '../Interface/LoginUser.Interface';
import { Router, RouterLink } from "@angular/router";
import { AuthServiceService } from '../auth-service.service';
import { map } from 'rxjs';
@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  UserLoginForm !: FormGroup;
  
  constructor( private fb : FormBuilder ,private router : Router , private Auth_service : AuthServiceService ) {
    this.UserLoginForm = this.fb.group({
      Email : ['', [Validators.required,Validators.email]],
      Password : ['',[Validators.required]]
    });
    
  }

  OnSubmit(UserLoginForm : any){ 
    if(this.UserLoginForm.valid){
      const User : UserLogin = UserLoginForm.value;
      this.Auth_service.Login(User).subscribe({
      next : (res : any) => {
        alert(res.message);
        this.Auth_service.CheckSession().subscribe((session) => {
          if(!session.isLoggedIn) return;
          const redirectPath = `${session.role.replace(' ','_')}`;
          this.router.navigate([redirectPath]);
        })
        
      },
      error : (err : any) => {
        alert(err.error);
      }
    });
    this.UserLoginForm.reset();
    }
  }
 
  
}


