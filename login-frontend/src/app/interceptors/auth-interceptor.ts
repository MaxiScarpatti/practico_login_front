import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const publicUrls = [
    '/api/login/',
    '/api/register/',
    '/api/forgot-password/',
    '/api/reset-password/'
  ];

  const isPublicRequest = publicUrls.some((url) => req.url.includes(url));

  if (isPublicRequest) {
    return next(req);
  }

  const token =
    localStorage.getItem('access') || sessionStorage.getItem('access');

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};