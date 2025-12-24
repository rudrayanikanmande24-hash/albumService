import { Component, OnInit } from '@angular/core';
import { Ialbum } from '../model/album';
import { Album2Service } from '../album2.service';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-album2-list',
  templateUrl: './album2-list.component.html',
  styleUrls: ['./album2-list.component.scss']
})
export class Album2ListComponent implements OnInit {

   albumArr:Ialbum[]=[]
  
  constructor(
    private _albumService : Album2Service,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._albumService.fetchAllAlbum()
     .subscribe(res=>{
      this.albumArr=res
     })
     console.log(this.albumArr);
     
  }

  onEdit(r:Ialbum){
    console.log(r);
    this._albumService.editObj$.next(r)
  }

  onRemove(id:string){
   let getConfirm = confirm(`Are you sure,We want to Remove !!!`)
   if(getConfirm){
    console.log(id);
    this._albumService.removeAlbum(id)
    .subscribe({
      next:res=>{
        console.log(res);
        this._snackBar.openSnackBar(`The Album with Id ${res} Remove Successfully !!!`)
      },
      error:err=>{
        console.log(err);
        this._snackBar.openSnackBar(err)
      }
    })
   }
  }
}
