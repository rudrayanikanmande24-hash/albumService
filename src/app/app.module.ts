import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AlbumFormComponent } from './album-form/album-form.component';
import { AlbumCardComponent } from './album-card/album-card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { Album2FormComponent } from './album2-form/album2-form.component';
import { Album2ListComponent } from './album2-list/album2-list.component';
import { Album3FormComponent } from './album3-form/album3-form.component';
import { Album3TableComponent } from './album3-table/album3-table.component';
import {MatIconModule} from '@angular/material/icon';



@NgModule({
  declarations: [
    AppComponent,
    AlbumFormComponent,
    AlbumCardComponent,
    Album2FormComponent,
    Album2ListComponent,
    Album3FormComponent,
    Album3TableComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    FormsModule,
    MatSnackBarModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
