import { HttpInterceptorFn } from '@angular/common/http';
import { StorageUtil } from '../utils/storage';

/**
 * HTTP Interceptor to attach authentication token to requests
 */
export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = StorageUtil.getToken();

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};
