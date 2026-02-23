import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  constructor(private http: HttpClient) { }

  getproduct(){

    return this.http.get('https://dummyjson.com/products');}

  getsingleproduct(id:string) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
}
