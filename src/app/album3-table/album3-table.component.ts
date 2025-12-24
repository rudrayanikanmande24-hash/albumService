import { Component, OnInit } from '@angular/core';
import { Ialbum } from '../model/album';
import { Album3Service } from '../album3.service';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-album3-table',
  templateUrl: './album3-table.component.html',
  styleUrls: ['./album3-table.component.scss']
})
export class Album3TableComponent implements OnInit {

  albumArr: Ialbum[] = [];

  constructor(
    private _albumSservice : Album3Service,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._albumSservice.fetchAlbum()
    .subscribe(res=>{
      this.albumArr=res
    })
    console.log(this.albumArr);
    
  }

  onRemove(id:string){
    let getConfirm = confirm(`Are You sure, you want to remove !!!`)
    if(getConfirm){
      console.log(id);
      this._albumSservice.removeAlbum(id)
      .subscribe({
        next:res=>{
          console.log(res);
          this._snackBar.openSnackBar(`The Album with Id ${res} remove successfully !!!`)
        },
        error:err=>{
          console.log(err);
          this._snackBar.openSnackBar(err)
        }
      })
    }
  }

  onEdit(album:Ialbum){
  console.log(album);
  this._albumSservice.editObj$.next(album)
  
  }
}
