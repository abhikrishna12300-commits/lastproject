import { Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  products:any[]=[];
  cards=[
    {name: 'hp',
      image:'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/315765_0_mUw4dQd_E.png?updatedAt=1763015587577' ,
      description:'The HP is a reliable laptop known for its performance and durability.',
    },
    {name:'dell' ,
      image:'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/315765_0_mUw4dQd_E.png?updatedAt=1763015587577',
      description:'The Dell laptop offer a sleek design and powerful features for professionals.'
       }
      ];

  constructor(private api: Apiservice){}

  ngOnInit(){
    this.api.getproduct().subscribe((data:any)=>{
      this.products=data.products;
    });
  }
}
