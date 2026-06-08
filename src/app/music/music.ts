import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-music',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './music.html',
  styleUrl: './music.css'
})
export class MusicComponent implements OnInit {

  musicList: any[] = [];

  title = '';
  artist = '';
  youtubeLink = '';

  role = '';

  API_URL = 'http://localhost:8080/music';

  constructor(
  private http: HttpClient,
  private auth: AuthService,
  private router: Router
) {}

  ngOnInit(): void {

    this.role = this.auth.getRole();

    this.loadMusic();
  }

  loadMusic() {

  this.http.get<any[]>(this.API_URL)
    .subscribe({
      next: (data) => {
        this.musicList = data;
        console.log(data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  addMusic() {

    const music = {
      title: this.title,
      artist: this.artist,
      youtubeLink: this.youtubeLink
    };

    this.http.post(`${this.API_URL}/add`, music)
      .subscribe(() => {

        this.loadMusic();

        this.title = '';
        this.artist = '';
        this.youtubeLink = '';
      });
  }

  deleteMusic(id: number) {

    this.http.delete(`${this.API_URL}/delete/${id}`)
      .subscribe(() => {
        this.loadMusic();
      });
  }

  logout() {

  this.auth.logout();

  this.router.navigate(['']);
  }
}