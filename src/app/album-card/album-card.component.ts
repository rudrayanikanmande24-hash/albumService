import { Component, OnInit } from '@angular/core';
import { Ialbum } from '../model/album';
import { AlbumService } from '../album.service';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-album-card',
  templateUrl: './album-card.component.html',
  styleUrls: ['./album-card.component.scss']
})
export class AlbumCardComponent implements OnInit {

  albumArr:Ialbum[]=[]

  constructor(
    private _albumService : AlbumService,
    private _snakBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._albumService.fetchAllAlbum()
    .subscribe(res=>{
      this.albumArr=res
    })
    console.log(this.albumArr);
    
  }

  onEdit(a:Ialbum){
    console.log(a);
    this._albumService.editObj$.next(a)
  }

  onRemove(id:string){
   let getConfirm=confirm(`Are You Sure, We Want to Remove !!!`)
   if(getConfirm){
    console.log(id);
   this._albumService.removeAlbum(id)
    .subscribe({
      next:res=>{
        console.log(res);
        this._snakBar.openSnackBar(`The Album with Id ${res} remove successfully !!!`)
      },
      error:err=>{
        console.log(err);
        this._snakBar.openSnackBar(err)
      }
    })
  }
   }
}
