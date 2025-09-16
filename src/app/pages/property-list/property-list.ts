import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Master } from '../../master';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './property-list.html',
  styleUrls: ['./property-list.css']
})

export class PropertiesComponent {
  registeredProperties: any[] = [];
  isListView: boolean = true;
  propertyObj: any = {
    "propertyId": 0,
    "title": "",
    "description": "",
    "propertyType": "",
    "address": "",
    "city": "",
    "state": "",
    "pincode": 0,
    "agentId": 0,
    "price": 0,
    "createdDate": new Date(),
    "thumbnailImage": "",
    "RealPropertyImages": []
  };
  successMessage: string = '';
  errorMessage: string = '';
  property: any = null;
  properties: any[] = [];
  user: any = null;
  userLoggedIn: boolean = false;
  commentText: string = '';
  comments: any[] = [];
  constructor(private router: Router, private route: ActivatedRoute, public master: Master) {
    const localData = localStorage.getItem('registeredProperties');
    if (localData != null) {
      this.registeredProperties = JSON.parse(localData)
    } else {
      this.registeredProperties = [{
        propertyId: 1,
        title: "2 BHK Flat in Kankarbagh",
        description: "Spacious 2 BHK with balcony, modular kitchen, and nearby market access.",
        propertyType: "Rent",
        address: "Lane 3, Kankarbagh Main Road",
        city: "Patna",
        state: "Bihar",
        pincode: 800020,
        agentId: 101,
        price: 12000,
        createdDate: new Date(),
        thumbnailImage: "https://www.realestateindia.com/patna-property/2-bhk-flats-apartments-for-sale-price-61-lakhs-to-70-lakhs-ffid.htm",
        RealPropertyImages: [
          "https://www.nanubhaiproperty.com/property-details/2-bhk-800-sq-ft-builder-floor-apartment-for-rent-patel-nagar-in-patna?pid=kjRPraZ6/Kj/mYBmvf9CmA==",
          "https://www.99acres.com/2-bhk-society-flats-apartments-in-patna-15-lakhs-to-25-lakhs-ffid"
        ]
      },
      {
        propertyId: 2,
        title: "3 BHK Luxury Apartment in Boring Road",
        description: "Fully furnished apartment with lift, parking, and modern amenities.",
        propertyType: "Sale",
        address: "Block A, Boring Road Extension",
        city: "Patna",
        state: "Bihar",
        pincode: 800001,
        agentId: 102,
        price: 6500000,
        createdDate: new Date(),
        thumbnailImage: "https://saakaar.com/premium-3-bhk-flats-in-patna-modern-amenities-for-a-luxurious-lifestyle/",
        RealPropertyImages: [
          "https://www.satyamevgroups.com/blog/buy-3-bhk-flat-in-patna-ready-to-move/",
          "https://www.booking.com/hotel/in/3-bhk-air-deck-luxury-apartment.en-gb.html"
        ]
      },
      {
        propertyId: 3,
        title: "1 BHK Studio Flat in Rajendra Nagar",
        description: "Compact studio ideal for working professionals, close to railway station.",
        propertyType: "Rent",
        address: "Sector 2, Rajendra Nagar",
        city: "Patna",
        state: "Bihar",
        pincode: 800016,
        agentId: 103,
        price: 8000,
        createdDate: new Date(),
        thumbnailImage: "https://saakaar.com/affordable-and-fully-furnished-1-bhk-studio-flats-in-danapur-by-saakaar-constructions/",
        RealPropertyImages: [
          "https://www.99acres.com/1-bhk-studio-apartments-for-rent-in-north-sri-krishna-puri-patna-ffid",
          "https://www.airbnb.co.in/rooms/1209198417840405951"
        ]
      },
      {
        propertyId: 4,
        title: "4 BHK Duplex Villa in Bailey Road",
        description: "Independent villa with garden, garage, and spacious interiors.",
        propertyType: "Sale",
        address: "Bailey Road, Near RPS More",
        city: "Patna",
        state: "Bihar",
        pincode: 800014,
        agentId: 104,
        price: 12000000,
        createdDate: new Date(),
        thumbnailImage: "https://www.indiamart.com/proddetail/4-bhk-duplex-cottage-7004866788.html",
        RealPropertyImages: [
          "https://housing.com/buy-villas-in-patna-for-sale-srpid-M74P2804np4cp68b4mzf",
          "https://www.99acres.com/4-bhk-villas-in-patna-ffid"
        ]
      }];
    }
  }

  submitComment(property: any) {
    if (!this.commentText.trim()) return;

    const newComment = {
      propertyId: property.propertyId,
      username: this.master.user().username,
      text: this.commentText,
      timestamp: new Date()
    };

    const allComments = JSON.parse(localStorage.getItem('propertyComments') || '[]');
    allComments.push(newComment);
    localStorage.setItem('propertyComments', JSON.stringify(allComments));

    this.comments.push(newComment);
    this.commentText = '';
  }

  createProperty() {
    if (this.propertyObj.title && this.propertyObj.description && this.propertyObj.address && this.propertyObj.city && this.propertyObj.state && this.propertyObj.pincode && this.propertyObj.price && this.propertyObj.thumbnailImage) {
      this.registeredProperties.push(this.propertyObj);
      // console.log(this.propertyObj, this.registeredProperties);

      localStorage.setItem('registeredProperties', JSON.stringify(this.registeredProperties));
      alert('Registration successful!');
      this.router.navigate(['/home']);
      this.successMessage = 'Registration successful!';
      this.errorMessage = '';
    } else {
      this.errorMessage = 'All fields are required.';
      this.successMessage = '';
    }
  }

  toggleDetails(property: any) {
    property.showDetails = !property.showDetails;
    const id = Number(property.propertyId);
    const allComments = JSON.parse(localStorage.getItem('propertyComments') || '[]');
    this.comments = allComments.filter((c: any) => c.propertyId === id);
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