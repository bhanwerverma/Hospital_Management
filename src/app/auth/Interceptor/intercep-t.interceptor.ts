import { HttpInterceptorFn } from '@angular/common/http';

export const intercepTInterceptor: HttpInterceptorFn = (req, next) => {

  const newReq = req.clone({
    withCredentials: true   // IMPORTANT
  });

  return next(newReq);
};
