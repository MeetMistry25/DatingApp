import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { RouterOutlet } from '@angular/router';
import { Nav } from "../Layout/nav/nav";
import { AccountService } from '../Core/services/account-service';
import { Home } from "../Features/home/home";

@Component({
  selector: 'app-root',

  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [Nav, Home]
})
export class App implements OnInit {
  private accountService = inject(AccountService);
  private http = inject(HttpClient);
  protected title = 'Dating App';
  protected members = signal<any>([]);

  async ngOnInit(){
   this.members.set(await this.getMembers())
   this.setCurrentUser();
  }

  setCurrentUser(){
    const userString = localStorage.getItem('user');
    if (!userString) return;
    const user = JSON.parse(userString);
    this.accountService.currentUser.set(user);
  }

  async getMembers() {
    try {
      return lastValueFrom(this.http.get('https://localhost:5001/api/members'));
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}