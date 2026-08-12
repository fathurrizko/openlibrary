import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Book, BookDetails } from '../models/book';
import { ConstantService } from './constant.service';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private readonly apiBase = 'https://openlibrary.org';
  private readonly searchUrl = `${this.apiBase}/search.json`;

  constructor(private http: HttpClient, private constant: ConstantService) { }

  search(query: string, limit = this.constant.DEFAULT_LIMIT_PER_PAGE): Observable<Book[]> {
    const params = {
      q: query,
      fields: 'key,title,author_name,first_publish_year',
      limit: String(limit),
    };
    return this.http
      .get<{ docs: Book[] }>(this.searchUrl, { params })
      .pipe(map((response) => response.docs ?? []));
  }

  getBook(key: string): Observable<BookDetails> {
    return this.http.get<BookDetails>(`${this.apiBase}${key}.json`);
  }

  coverUrl(coverId?: number, size: 'S' | 'M' | 'L' = 'M'): string | undefined {
    return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : undefined;
  }
}
