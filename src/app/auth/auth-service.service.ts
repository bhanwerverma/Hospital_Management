import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User_Registration } from './Interface/RegistrationUser.Interface';
import { UserLogin } from './Interface/LoginUser.Interface';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  private BaseUrl = 'http://localhost:5228/api';

  constructor(private http : HttpClient , private router : Router) { }

  RegisteredUser(User: User_Registration) :Observable <any>{
    return this.http.post<any>(`${this.BaseUrl}/User/register`,User);
  }

  Login(User:UserLogin) : Observable<any>
  {
    return this.http.post<any>(`${this.BaseUrl}/User/login`,User, {withCredentials : true});
  }

  CheckSession():Observable<any>
  {
    return this.http.get<any>(`${this.BaseUrl}/User/Check-Session`,{withCredentials: true})
  }

  getUserRole():Observable<any>
  {
    return this.http.get(`${this.BaseUrl}/Role/Roles`)
  }
  LogOut():Observable<any>{
    return this.http.post(`${this.BaseUrl}/User/LogOut`,{},{withCredentials: true});
  }
}
