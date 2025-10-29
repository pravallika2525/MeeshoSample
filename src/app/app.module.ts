import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClientModule} from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductComponent } from './commoncomponent/product/product.component';
import { ProductdetailsComponent } from './commoncomponent/productdetails/productdetails.component';
import { WelcomeComponent } from './commoncomponent/welcome/welcome.component';
import { PagenotComponent } from './commoncomponent/pagenot/pagenot.component';

import { ReactiveFormsModule } from '@angular/forms';
import { RegistrationComponent } from './commoncomponent/registration/registration.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    ProductdetailsComponent,
    WelcomeComponent,
    PagenotComponent,
  
    RegistrationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
