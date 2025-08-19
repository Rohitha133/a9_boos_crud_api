import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  books:any[]=[];

  bName:string='';
  bimgurl:string='';
  bauth:string='';
  bid:string='';
  newBook:any={};
  url:string='https://cab4ac1367fec56f8433.free.beeceptor.com/api/books/';
  showForm:boolean=false;
  editMode:boolean=false;

  constructor(public hc:HttpClient){
  this.hc.get(this.url)
  .subscribe((res:any)=>
  {
    this.books=res;
  })
}
  add()
  {
    if(this.editMode)
    {
      this.newBook={
      "image_url":this.bimgurl,
      "name":this.bName,
      "author":this.bauth
      };
      this.hc.put(this.url+this.bid,this.newBook)
      .subscribe((res:any)=>{
        window.location.reload();
        this.editMode=false;
      })
    }
    else{
      this.newBook={
        "image_url":this.bimgurl,
        "name":this.bName,
        "author":this.bauth
      };
      this.hc.post(this.url,this.newBook)
    // .subscribe((res:any)=>console.log(res));
      .subscribe((res:any)=>window.location.reload()); 
    } 
  }
  show()
  {
    this.showForm=true;
  }
  hide()
  {
    this.showForm=false;
  }
  change(id:string,name:string,author:string,url1:string)
  {
    this.editMode=true;
    this.showForm=true;
    this.bName=name;
    this.bauth=author;
    this.bimgurl=url1;
    this.bid=id;
  }
  removeBook(id:any)
  {
    // this.hc.delete(`https://cab4ac1367fec56f8433.free.beeceptor.com/api/books/${id}`)
    this.hc.delete(this.url+id)
    .subscribe((res:any)=>window.location.reload())
  }
}
