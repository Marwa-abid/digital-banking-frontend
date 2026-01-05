import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode"; // Assure-toi que c'est installé

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated: boolean = false;
  roles: string[] = [];
  username: string | undefined;
  accessToken: string | undefined;
  backendHost: string = "http://localhost:8085";

  constructor(private http: HttpClient) { }

  public login(username: string, password: string): Observable<any> {
    let options = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };
    let params = new HttpParams().set("username", username).set("password", password);
    return this.http.post(`${this.backendHost}/auth/login`, params, options);
  }

  public loadProfile(data: any) {
    this.isAuthenticated = true;
    this.accessToken = data['access-token'];

    // DECODAGE DU TOKEN : C'est ici que l'on récupère les vrais rôles
    let decodedToken: any = jwtDecode(this.accessToken!);
    this.username = decodedToken.sub;
    this.roles = decodedToken.scope; // Vérifie si c'est 'scope' ou 'roles' dans ton JWT backend
  }

  public logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.roles = [];
  }
}
