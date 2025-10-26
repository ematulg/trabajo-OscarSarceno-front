import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  private _snackBar = inject(MatSnackBar);

  openSnackBar(message: string, type: 'success' | 'validation' | 'error'): void {

    let styleClass: string = '';

    if(type === 'success')
      styleClass = 'success-snackbar';
    else if(type === 'validation')
      styleClass = 'validation-snackbar';
    else if(type === 'error')
      styleClass = 'error-snackbar';

    this._snackBar.open(message, '', {
      horizontalPosition: 'end',
      verticalPosition: 'top',
      duration: 3000,
      panelClass: [styleClass]
    });
  }
}
