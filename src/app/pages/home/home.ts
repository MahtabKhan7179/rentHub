// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-home',
//   imports: [],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class Home {

// }

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../master';
import { PropertiesComponent } from '../property-list/property-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule, PropertiesComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  user: any = null;
  registeredProperties: any[] = [ ];

  constructor(private router: Router, public master:Master) {
    const localData = localStorage.getItem('registeredProperties');
    if(localData != null) {
      this.registeredProperties = JSON.parse(localData)
    }
  }

  ngOnInit() {
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }
  }

  toggleDetails(property: any) {
    property.showDetails = !property.showDetails;
  }

  makeEnquiry(property: any) {
    const enquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
    enquiries.push({
      propertyId: property.id,
      title: property.title,
      timestamp: new Date()
    });
    localStorage.setItem('enquiries', JSON.stringify(enquiries));
    alert(`Enquiry submitted for: ${property.title}`);
  }
}