import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MeeshoservService } from 'src/app/service/meeshoserv.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {

 formgroup!:FormGroup
constructor(private service:MeeshoservService,private fb:FormBuilder){
  this.formgroup=this.fb.group({
    id:['',Validators.required],
    name:['',Validators.required],
    mainimg:['',Validators.required],
    oprice:['',Validators.required],
    offprice:['',Validators.required],
     discount:['',Validators.required],
    rating:['',Validators.required],
     review:['',Validators.required],
    delivery:['',Validators.required],
  })

}



onsubmit() {
    if (this.formgroup.valid) {
      this.service.adddata(this.formgroup.value).subscribe(() => {
        alert("Succesfully Inserted!");
        //this.formgroup.reset();
      })

    }
    else {
      alert("Invalid Details!");
    }
  }
}