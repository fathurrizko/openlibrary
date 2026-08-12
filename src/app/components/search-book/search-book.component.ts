import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book';
import { BookService, ConstantService } from '../../services';
import { catchError, debounceTime, distinctUntilChanged, of, Subject, switchMap, takeUntil } from 'rxjs';

@Component({
  selector: 'app-search-book',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './search-book.component.html',
  styleUrl: './search-book.component.scss'
})

export class SearchBookComponent implements OnInit, OnDestroy {
  query = new FormControl('');
  results: Book[] = [];
  loading = false;
  searched = false;
  error = '';

  private destroy$ = new Subject<void>();

  constructor(
    private bookService: BookService,
    private constant: ConstantService
  ) { }

  ngOnInit(): void {
    this.query.valueChanges.pipe(
      debounceTime(this.constant.DEBOUNCE_TIME),
      distinctUntilChanged(),
      switchMap((term) => {
        const q = (term ?? '').trim();
        if (!q) {
          this.results = [];
          this.error = '';
          this.loading = false;
          return of([] as Book[]);
        }

        this.loading = true;
        this.searched = true;
        this.error = '';

        return this.bookService.search(q).pipe(
          catchError(() => {
            this.error = 'Something went wrong while searching. Please try again later.';
            return of([] as Book[]);
          }),
        )
      }), 
      takeUntil(this.destroy$)
    ).subscribe((books) => {
      this.loading = false
      this.results = books
    })
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
