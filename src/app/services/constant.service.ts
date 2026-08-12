import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConstantService {
  MAX_SUBJECT = 10;
  DEFAULT_LIMIT_PER_PAGE = 20;
  DEBOUNCE_TIME = 400;
}
