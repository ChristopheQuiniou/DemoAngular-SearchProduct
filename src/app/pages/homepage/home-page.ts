import { Component } from '@angular/core';
import { ImageCard } from "../../shared/image-card/image-card";


@Component({
  selector: 'app-homepage',
  imports: [ImageCard],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
