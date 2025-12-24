import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Album2Service } from '../album2.service';
import { UuidService } from '../uuid.service';
import { SnackbarService } from '../snackbar.service';
import { NgForm } from '@angular/forms';
import { Ialbum } from '../model/album';

@Component({
  selector: 'app-album2-form',
  templateUrl: './album2-form.component.html',
  styleUrls: ['./album2-form.component.scss']
})
export class Album2FormComponent implements OnInit {
 
  @ViewChild('albumForm') albumForm ! : NgForm
  private _albumService = inject(Album2Service)
  private _uuidService = inject(UuidService)
  private _snackBar = inject(SnackbarService)
  isEdit : boolean=false
  eidtObj!:Ialbum
  
  constructor() { }

  ngOnInit(): void {
    this._albumService.editObj$
     .subscribe(res=>{
      console.log('Get Edit Object',res);
      this.isEdit=true
      this.eidtObj=res
      this.albumForm.form.patchValue(res)
     })
  }

  onAddAlbum(){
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
          this._snackBar.openSnackBar(`The album ${res.title} added successfully !!!`)
        },
        error:err=>{
          console.log(err);
          this._snackBar.openSnackBar(`Something went wrong !!!`)
        }
      })
    }
  }

  onupdate(){
    if(this.albumForm.valid){
      let UpdateObj:Ialbum={
       ...this.albumForm.value,
       id:this.eidtObj.id
      }
      console.log(UpdateObj);
      this._albumService.updateAlbum(UpdateObj)
      .subscribe({
        next:res=>{
          console.log(res);
          this.albumForm.reset()
          this.isEdit=false
          this._snackBar.openSnackBar(`The album with id ${UpdateObj.id} Updates successfully !!`)
        }
      })
    }
  }
}
