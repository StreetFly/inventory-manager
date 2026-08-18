import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ObjectsService } from '../objects.service';
import { ApiObject } from '../object.model'
import { SavedService } from '../../saved/saved.service';

@Component({
  selector: 'app-object-list',
  imports: [RouterLink],
  templateUrl: './object-list.html',
  styleUrl: './object-list.css',
})
export class ObjectList implements OnInit {
    private readonly objectsService = inject(ObjectsService);
    private readonly savedService = inject(SavedService);

    publicObjects = signal<ApiObject[]>([]);
    inventoryObjects = signal<ApiObject[]>([]);

    publicLoading = signal(true);
    inventoryLoading = signal(true);

    publicError = signal('');
    inventoryError = signal('');

    deleteConfirmId = signal<string | null>(null);

    ngOnInit(): void {
        this.loadPublicObjects();
        this.loadInventoryObjects();
    }

    loadPublicObjects(): void {
        this.publicLoading.set(true);
        this.publicError.set('');

        this.objectsService.getPublicObjects().subscribe({
            next: (objects) => {
                this.publicObjects.set(objects);
                this.publicLoading.set(false);
            },

            error: (error) => {
                console.error('Public API error:', error);

                this.publicError.set(
                    'Unable to load public objects'
                );

                this.publicLoading.set(false);
            }
        });
    }

    loadInventoryObjects(): void {
        this.inventoryLoading.set(true);
        this.inventoryError.set('');

        this.objectsService.getInventoryObjects().subscribe({
            next: (objects) => {
                this.inventoryObjects.set(objects);
                this.inventoryLoading.set(false);
            },

            error: (error) => {
                console.error('Inventory API error:', error);

                this.inventoryError.set(
                    'Unable to load inventory'
                );

                this.inventoryLoading.set(false);
            }
        });
    }

    confirmDelete(id: string): void {
    this.deleteConfirmId.set(id);
    }

    cancelDelete(): void {
        this.deleteConfirmId.set(null);
    }

    deleteObject(id: string): void {
        this.objectsService.deleteObject(id).subscribe({
            next: () => {
                this.deleteConfirmId.set(null);
                this.loadInventoryObjects();
            },

            error: (error) => {
                console.error('Delete error:', error);

                this.inventoryError.set(
                'Unable to delete inventory object'
                );
            }
        });
    }

    saveObject(
        object: ApiObject,
        source: string
    ): void {
        this.savedService.saveItem({
            objectId: object.id,
            objectName: object.name,
            source: source
        }).subscribe({
            next: () => {
                window.alert(
                    'Object saved'
                );
            },

            error: (error) => {
                console.error(
                    'Save error:',
                    error
                );

                window.alert(
                    'Unable to save object'
                );
            }
        });
    }
}
