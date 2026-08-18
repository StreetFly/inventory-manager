import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { form, FormField, required, minLength, min } from '@angular/forms/signals';
import { ObjectsService } from '../objects.service';

@Component({
    selector: 'app-object-form',
    imports: [
        FormField,
        RouterLink
    ],
    templateUrl: './object-form.html',
    styleUrl: './object-form.css'
})
export class ObjectForm implements OnInit {
    private readonly objectsService = inject(ObjectsService);
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    submitting = signal(false);
    loading = signal(false);
    errorMessage = signal('');
    editMode = signal(false);

    private objectId: string | null = null;

    objectModel = signal({
        name: '',
        color: '',
        price: 0
    });

    objectForm = form(
    this.objectModel,
    (path) => {
        required(path.name, {
            message: 'Name is required'
        });

        minLength(path.name, 3, {
            message: 'Name must be at least 3 characters'
        });

        required(path.color, {
            message: 'Color is required'
        });

        required(path.price, {
            message: 'Price is required'
        });

        min(path.price, 0.01, {
            message: 'Price must be greater than $0'
        });
    }
);

    ngOnInit(): void {
        this.objectId =
            this.route.snapshot.paramMap.get('id');

        if (this.objectId) {
            this.editMode.set(true);
            this.loadObject(this.objectId);
        }
    }

    loadObject(id: string): void {
        this.loading.set(true);

        this.objectsService
            .getInventoryObject(id)
            .subscribe({
                next: (object) => {
                    this.objectForm.name().value.set(
                        object.name
                    );

                    this.objectForm.color().value.set(
                        typeof object.data?.['color'] === 'string'
                            ? object.data['color']
                            : ''
                    );

                    this.objectForm.price().value.set(
                        typeof object.data?.['price'] === 'number'
                            ? object.data['price']
                            : 0
                    );

                    this.loading.set(false);
                },

                error: (error) => {
                    console.error(error);

                    this.errorMessage.set(
                        'Unable to load object'
                    );

                    this.loading.set(false);
                }
            });
    }

    onSubmit(): void {
        if (this.objectForm().invalid()) {
            return;
        }

        this.submitting.set(true);
        this.errorMessage.set('');

        const formValue =
            this.objectForm().value();

        const object = {
            name: formValue.name,

            data: {
                color: formValue.color,
                price: formValue.price
            }
        };

        if (this.editMode() && this.objectId) {
            this.objectsService
                .updateObject(
                    this.objectId,
                    object
                )
                .subscribe({
                    next: (updatedObject) => {
                        this.router.navigate([
                            '/inventory',
                            updatedObject.id
                        ]);
                    },

                    error: (error) => {
                        console.error(error);

                        this.errorMessage.set(
                            'Unable to update object'
                        );

                        this.submitting.set(false);
                    }
                });

            return;
        }

        this.objectsService
            .createObject(object)
            .subscribe({
                next: () => {
                    this.router.navigate([
                        '/objects'
                    ]);
                },

                error: (error) => {
                    console.error(error);

                    this.errorMessage.set(
                        'Unable to create object'
                    );

                    this.submitting.set(false);
                }
            });
    }
}