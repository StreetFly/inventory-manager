import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiObject, CreateObjectRequest, UpdateObjectRequest } from './object.model';

@Injectable({
  providedIn: 'root'
})
export class ObjectsService {
    private readonly http = inject(HttpClient);

    private readonly publicApiUrl =
        'https://api.restful-api.dev/objects';

    private readonly inventoryApiUrl =
        'http://localhost:3000/api/inventory';

    getPublicObjects(): Observable<ApiObject[]> {
        return this.http.get<ApiObject[]>(
            this.publicApiUrl
        );
    }

    getPublicObject(id: string): Observable<ApiObject> {
        return this.http.get<ApiObject>(
            `${this.publicApiUrl}/${id}`
        );
    }

    getInventoryObjects(): Observable<ApiObject[]> {
        return this.http.get<ApiObject[]>(
            this.inventoryApiUrl
        );
    }

    getInventoryObject(id: string): Observable<ApiObject> {
        return this.http.get<ApiObject>(
            `${this.inventoryApiUrl}/${id}`
        );
    }

    createObject(
        object: CreateObjectRequest
    ): Observable<ApiObject> {
        return this.http.post<ApiObject>(
            this.inventoryApiUrl,
            object
        );
    }

    updateObject(
        id: string,
        object: UpdateObjectRequest
    ): Observable<ApiObject> {
        return this.http.put<ApiObject>(
            `${this.inventoryApiUrl}/${id}`,
            object
        );
    }

    deleteObject(id: string): Observable<unknown> {
        return this.http.delete(
            `${this.inventoryApiUrl}/${id}`
        );
    }
}