import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('userRole');

  if (!userId || userId === 'undefined') {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      'x-user-id': userId,
      'x-user-role': userRole || 'employee'
    }
  });

  return next(authReq);
};
