import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServiceService } from '../auth-service.service';
import { User_Registration } from '../Interface/RegistrationUser.Interface';
import { CommonModule, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IRoles } from '../Interface/Roler.Interface';

@Component({
  selector: 'app-registration',
  imports: [CommonModule, ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent implements OnInit {
  RegistrationForm !: FormGroup;
  Role: IRoles[] = []
  emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  passwordPattern = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#\$%^&*()]).{8,32}$/;
  PhonePattern = /^\+?[0-9\s-]{7,15}$/;
  constructor(private fb: FormBuilder, private Auth_service: AuthServiceService) {
    this.RegistrationForm = this.fb.group({
      FirstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      LastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      Email: ['', [Validators.required, Validators.email, Validators.pattern(this.emailPattern)]],
      Password: ['', [Validators.required, Validators.pattern(this.passwordPattern)]],
      PhoneNumber: ['', [Validators.required, Validators.pattern(this.PhonePattern)]],
      RoleID: ['', [Validators.required]],
      DateOfBirth: ['', [Validators.required]]
    });

  }
  ngOnInit(): void {
    
    if (this.Role.length == 0) {
      this.Auth_service.getUserRole().subscribe(roles => {
        this.Role = roles;
        console.log(this.Role);

      })
    }

  }

  OnSubmit(RegistrationForm: any) {

    if (RegistrationForm.valid) {

      const User: User_Registration = this.RegistrationForm.value
      console.log(User);
      this.Auth_service.RegisteredUser(User).subscribe(
        {
          next: (res) => {
            alert(res.message)
          },
          error: (err: any) => {
            alert(err.error?.Exception_message);
            alert(err.error?.InnerException_message);
          }
        }
      )
      this.RegistrationForm.reset();

    }
  }


}
