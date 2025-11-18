import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Headerdash } from './shared/headerdash/headerdash';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,Headerdash],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
