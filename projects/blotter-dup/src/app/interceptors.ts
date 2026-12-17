import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, tap } from 'rxjs';

const cache = new Map<string, HttpResponse<unknown>>();

/** Added last sprint "to make the blotter faster". Caches every GET response. */
export const cacheInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method !== 'GET') return next(req);
  const hit = cache.get(req.urlWithParams);
  if (hit) return of(hit.clone());
  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) cache.set(req.urlWithParams, event.clone());
    }),
  );
};

/** Test helper: empties the cache between tests. */
export function clearHttpCache(): void {
  cache.clear();
}

/** The interceptors the app registers, in order. The grading tests use this list. */
export const interceptors: HttpInterceptorFn[] = [cacheInterceptor];
