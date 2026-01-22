import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { AuthResponse, LoginRequest, RegisterRequest, RegisterResponse } from '../models/auth.interface';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})

export class ApiService {
  
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  // Register:
  register(data: RegisterRequest): Observable<RegisterResponse>{
    return this.http.post<RegisterResponse>(`${this.baseUrl}/Auth/register`, data);
  }


  //Login:
  login(credentials: LoginRequest): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(`${this.baseUrl}/Auth/login`, credentials);
  }


  //Get all users:
  

}
