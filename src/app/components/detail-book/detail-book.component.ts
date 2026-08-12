import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookDetails } from '../../models/book';
import { catchError, of, Subject, switchMap, takeUntil } from 'rxjs';
import { BookService, ConstantService } from '../../services';

@Component({
  selector: 'app-detail-book',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detail-book.component.html',
  styleUrl: './detail-book.component.scss'
})
export class DetailBookComponent implements OnInit, OnDestroy {
  book?: BookDetails;
  coverUrl?: string;
  loading = true;
  error = false;
  MAX_SUBJECT: number;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private constant: ConstantService
  ) {
    this.MAX_SUBJECT = constant.MAX_SUBJECT
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const key = params.get('key') ?? '';
          this.loading = true;
          this.error = false;
          return this.bookService.getBook(key).pipe(catchError(() => of(null)));
        }),
        takeUntil(this.destroy$),
      )
      .subscribe((book) => {
        this.loading = false;
        if (!book) {
          this.error = true;
          return;
        }
        this.book = book;
        const coverId = book.covers?.find((id) => id);
        this.coverUrl = this.bookService.coverUrl(coverId, 'L');
      });
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get description(): string {
    const d = this.book?.description;
    if (!d) return '';
    return typeof d === 'string' ? d : d.value;
  }
}
