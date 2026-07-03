import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly contact = {
    phone: '+995 558 76 65 65',
    whatsapp: 'https://wa.me/995558766565',
    email: 'khatianagervadze93@gmail.com',
    facebook: 'https://www.facebook.com/ORTAcottages',
    instagram: 'https://www.instagram.com/orta_gonio',
  };
}