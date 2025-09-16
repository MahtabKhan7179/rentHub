// import { Routes } from '@angular/router';
// import { Home } from './pages/home/home';
// import { LoginComponent } from './pages/login/login';
// import { RegistrationComponent } from './pages/registration/registration';
// import { PropertyList } from './pages/property-list/property-list';

// export const routes: Routes = [
//     {
//         path: '',
//         redirectTo: 'home',
//         pathMatch: 'full'
//     },
//     {
//         path: 'home',
//         component: Home
//     },
//     {
//         path: 'login',
//         component: LoginComponent
//     },
//     {
//         path: 'register',
//         component: RegistrationComponent
//     },
//     {
//         path: 'propertyList',
//         component: PropertyList
//     }
// ];

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegistrationComponent } from './pages/registration/registration';
import { HomeComponent } from './pages/home/home';
import { PropertiesComponent } from './pages/property-list/property-list';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegistrationComponent },
//   { path: 'home', component: HomeComponent }
// ];

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'properties', component: PropertiesComponent },
  { path: 'register', component: RegistrationComponent },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
