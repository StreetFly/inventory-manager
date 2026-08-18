import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ObjectsService } from '../objects.service';
import { ApiObject } from '../object.model';

@Component({
    selector: 'app-object-details',
    imports: [RouterLink],
    templateUrl: './object-details.html',
    styleUrl: './object-details.css'
})
export class ObjectDetails implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly objectsService = inject(ObjectsService);

    object = signal<ApiObject | null>(null);
    loading = signal(false);
    errorMessage = signal('');
    inventoryObject = signal(false);

    ngOnInit(): void {
        const id =
            this.route.snapshot.paramMap.get('id');

        if (!id) {
            this.errorMessage.set(
                'No object ID was provided'
            );

            return;
        }

        this.inventoryObject.set(
            this.route.snapshot.data['source'] === 'inventory'
        );

        this.loadObject(id);
    }

    loadObject(id: string): void {
        this.loading.set(true);
        this.errorMessage.set('');

        const request = this.inventoryObject()
            ? this.objectsService.getInventoryObject(id)
            : this.objectsService.getPublicObject(id);

        request.subscribe({
            next: (object) => {
                this.object.set(object);
                this.loading.set(false);
            },

            error: (error) => {
                console.error(
                    'Error loading object:',
                    error
                );

                this.errorMessage.set(
                    'Unable to load this object'
                );

                this.loading.set(false);
            }
        });
    }

    getDataEntries(): [
        string,
        string | number | boolean | null
    ][] {
        const data = this.object()?.data;

        if (!data) {
            return [];
        }

        return Object.entries(data);
    }
}
