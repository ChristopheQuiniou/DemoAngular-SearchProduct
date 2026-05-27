import { Component } from '@angular/core';
import { ContactForm } from "../../Components/contact-form/contact-form";

@Component({
  selector: 'app-about-page',
  imports: [ContactForm],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {}
