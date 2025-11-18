import { Component, OnInit } from '@angular/core';
import { Ihome } from '../../cors/models/home.model';
import { Homeservice } from '../../cors/homeservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  implements OnInit{
homeData!:Ihome[];
constructor(private homeService:Homeservice){}
ngOnInit(){
  this.homeService.getHomeData().subscribe((data:Ihome[])=>{
    this.homeData=data;
  });
}
}
