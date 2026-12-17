import { HttpInterceptorFn } from '@angular/common/http';

/**
 * T17-Ex3 · STEP 1 · Attach the (dummy) token to every /api request:
 *   Authorization: Bearer dummy-token
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => next(req); // TODO STEP 1

/**
 * T17-Ex3 · STEP 2 · Turn an HTTP error into a plain Error the UI can show, with this message:
 *   "Request failed (<status>): <url>"     e.g. "Request failed (500): /api/trades"
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => next(req); // TODO STEP 2
