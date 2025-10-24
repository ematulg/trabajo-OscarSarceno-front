// import { HttpInterceptorFn } from '@angular/common/http';

// export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
//   // Clona la petición para incluir withCredentials en todas las requests
//   const clonedRequest = req.clone({
//     withCredentials: true
//   });

//   return next(clonedRequest);
// };



import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError, EMPTY } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

let sessionExpiredHandled = false;

export const jwtInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>, 
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  const router = inject(Router);

  // Rutas públicas que no requieren autenticación
  const publicRoutes = ['/login'];
  const isPublicRoute = publicRoutes.some(route => req.url.includes(route));

  // Clonar la petición con withCredentials para enviar cookies
  const authReq = req.clone({
    withCredentials: true
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Si es 401 (No autorizado) y no es una ruta pública
      if (error.status === 401 && !isPublicRoute && !sessionExpiredHandled) {
        sessionExpiredHandled = true;

        // Opcional: Mostrar mensaje al usuario
        alert('Tu sesión ha expirado. Por favor, inicia sesión nuevamente.');

        // Redirigir al login
        router.navigate(['/login']).then(() => {
          sessionExpiredHandled = false;
        });

        return EMPTY;
      }

      return throwError(() => error);
    })
  );
};