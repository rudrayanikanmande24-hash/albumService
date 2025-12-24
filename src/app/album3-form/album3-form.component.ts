import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Ialbum } from '../model/album';
import { NgForm } from '@angular/forms';
import { Album3Service } from '../album3.service';
import { UuidService } from '../uuid.service';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-album3-form',
  templateUrl: './album3-form.component.html',
  styleUrls: ['./album3-form.component.scss']
})
export class Album3FormComponent implements OnInit {

  @ViewChild('albumForm') albumFOrm ! : NgForm
  private _albumService = inject(Album3Service)
  private _uuidService = inject(UuidService)
  private _snackbar = inject(SnackbarService)
  isEdit:boolean=false
  editObj!:Ialbum
  
  constructor() { }

  ngOnInit(): void {
    this._albumService.editObj$
    .subscribe(res=>{
      console.log('Get Edit Object',res);
      this.isEdit=true
      this.editObj=res
      this.albumFOrm.form.patchValue(res)
    })
  }

  onAdd(){
    if(this.albumFOrm.valid){
      let albumObj={
        ...this.albumFOrm.value,
        id:this._uuidService.uuid()
      }
      console.log(albumObj);
      this.albumFOrm.reset()
      this._albumService.createAlbum(albumObj)
      .subscribe({
        next:res=>{
          console.log(res);
          this._snackbar.openSnackBar(`The album added successfully !!!`)
        },
        error:err=>{
          console.log(err);
          this._snackbar.openSnackBar(err)
        }
      })
    }
  }

  onUpdate(){
    if(this.albumFOrm.valid){
      let updateObj:Ialbum={
        ...this.albumFOrm.value,id:this.editObj.id
      }
      console.log(updateObj);
      this._albumService.updateALbum(updateObj)
      .subscribe({
        next:res=>{
          console.log(res);
          this.albumFOrm.reset()
          this.isEdit=false
          this._snackbar.openSnackBar(`The album with id ${updateObj.id} updated successfully !!!`)
        }
      })
    }
  }

}
