import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // Clona la petición para incluir withCredentials en todas las requests
  const clonedRequest = req.clone({
    withCredentials: true
  });

  return next(clonedRequest);
};