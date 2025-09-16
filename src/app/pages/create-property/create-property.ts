// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-create-property',
//   imports: [],
//   templateUrl: './create-property.html',
//   styleUrl: './create-property.css'
// })
// export class CreateProperty {

// }
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-property',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-property.html',
  styleUrls: ['./create-property.css']
})
export class CreatePropertyComponent {
  property = {
    title: '',
    type: '',
    price: '',
    location: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    furnished: false,
    amenities: {
      parking: false,
      lift: false,
      gym: false,
      wifi: false
    },
    vegetarianPreferred: ''
  };

  submitProperty() {
    const properties = JSON.parse(localStorage.getItem('createdProperties') || '[]');
    properties.push(this.property);
    localStorage.setItem('createdProperties', JSON.stringify(properties));
    alert('Property created successfully!');
    this.resetForm();
  }

  resetForm() {
    this.property = {
      title: '',
      type: '',
      price: '',
      location: '',
      contactName: '',
      contactPhone: '',
      contactEmail: '',
      furnished: false,
      amenities: {
        parking: false,
        lift: false,
        gym: false,
        wifi: false
      },
      vegetarianPreferred: ''
    };
  }
}
