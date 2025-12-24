import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AlbumService } from '../album.service';
import { UuidService } from '../uuid.service';
import { SnackbarService } from '../snackbar.service';
import { Ialbum } from '../model/album';

@Component({
  selector: 'app-album-form',
  templateUrl: './album-form.component.html',
  styleUrls: ['./album-form.component.scss']
})
export class AlbumFormComponent implements OnInit {
  @ViewChild('albumForm') albumForm!:NgForm
  private _albumService = inject(AlbumService)
  private _uuidService = inject(UuidService)
  private _snackbarSerivce = inject(SnackbarService)
  isEdit:boolean=false
  editObj!:Ialbum
  constructor() { }

  ngOnInit(): void {
    this._albumService.editObj$
    .subscribe(res=>{
      console.log('Get Edit Object',res);
      this.isEdit=true
      this.editObj=res
      this.albumForm.form.patchValue(res)
    })
  }

  onAlbumAdd(){
    if(this.albumForm.valid){
      let albumObj={
        ...this.albumForm.value,
        id:this._uuidService.uuid()
      }
      console.log(albumObj);
      this.albumForm.reset()
      this._albumService.createAlbum(albumObj)
       .subscribe({
        next:res=>{
          console.log(res);
          this._snackbarSerivce.openSnackBar(`The album ${res.title} added successfully !!!`)
        },
        error:err=>{
          console.log(err);
          this._snackbarSerivce.openSnackBar(`Something went wrong !!!`)
        }
       })
    }
  }

  onupdate(){
    if(this.albumForm.valid){

      let UpdtaeObj:Ialbum={
        ...this.albumForm.value,id:this.editObj.id
      }
      console.log(UpdtaeObj);
      this._albumService.updateAlbum(UpdtaeObj)
      .subscribe({
        next:res=>{
          console.log(res);
          this.albumForm.reset()
          this.isEdit=false
          this._snackbarSerivce.openSnackBar(`The Album with Id ${UpdtaeObj.id} Updated successfully !!!`)
        }
      })
    }
  }
  

}
