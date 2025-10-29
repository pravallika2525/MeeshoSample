import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './commoncomponent/welcome/welcome.component';
import { ProductComponent } from './commoncomponent/product/product.component';
import { PagenotComponent } from './commoncomponent/pagenot/pagenot.component';

import { RegistrationComponent } from './commoncomponent/registration/registration.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'product',component:ProductComponent},
  {path:'register',component:RegistrationComponent},
  {path:'**',component:PagenotComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
