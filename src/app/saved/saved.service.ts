import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SavedItem, SaveItemRequest } from './saved.model';

@Injectable({
    providedIn: 'root'
})
export class SavedService {
    private readonly http = inject(HttpClient);

    private readonly apiUrl =
        'http://localhost:3000/api/saved';

    getSavedItems(): Observable<SavedItem[]> {
        return this.http.get<SavedItem[]>(
            this.apiUrl
        );
    }

    saveItem(
        item: SaveItemRequest
    ): Observable<SavedItem> {
        return this.http.post<SavedItem>(
            this.apiUrl,
            item
        );
    }

    deleteSavedItem(
        id: number
    ): Observable<unknown> {
        return this.http.delete(
            `${this.apiUrl}/${id}`
        );
    }
}