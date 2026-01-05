import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  // L'utilisation de 'public' permet au fichier HTML d'accéder à authService.roles
  constructor(public authService: AuthService, private router: Router) { }

  ngOnInit(): void {
  }

  handleLogout() {

    this.authService.logout();
    this.router.navigateByUrl("/login");
  }

}
