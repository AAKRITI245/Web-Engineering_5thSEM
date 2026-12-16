
import { HttpError } from '../utils/http-error.js';

export function errorHandler(err, req, res, next) {
  const status = err instanceof HttpError ? err.status : 500;

  const response = {
    type: 'about:blank',
    title: err instanceof HttpError ? err.title : 'Internal Server Error',
    status,
    detail: err instanceof HttpError
      ? err.detail
      : 'An unexpected error occurred',
    instance: req.originalUrl,
    requestId: req.id,
  };

  if (err instanceof HttpError && err.extras.errors) {
    response.errors = err.extras.errors;
  }

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).type('application/problem+json').json(response);
}
