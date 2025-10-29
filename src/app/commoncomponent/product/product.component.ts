import { Component } from '@angular/core';
import { Meesho } from 'src/app/model/meesho';
import { MeeshoservService } from 'src/app/service/meeshoserv.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
 meesho:Meesho[]=[];
  constructor(private service:MeeshoservService){}
  ngOnInit():void{
    this.service.getdata().subscribe(data=>this.meesho=data)
  }
}
