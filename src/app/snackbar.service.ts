import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
   private _snackBarService : MatSnackBar
  ) { }

  openSnackBar(msg:string){
    this._snackBarService.open(msg,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
}
