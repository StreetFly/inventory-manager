import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ObjectsService } from '../objects.service';

@Component({
    selector: 'app-object-form',
    imports: [
        ReactiveFormsModule,
        RouterLink
    ],
    templateUrl: './object-form.html',
    styleUrl: './object-form.css'
})
export class ObjectForm implements OnInit {
    private readonly formBuilder = inject(FormBuilder);
    private readonly objectsService = inject(ObjectsService);
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    submitting = signal(false);
    loading = signal(false);
    errorMessage = signal('');
    editMode = signal(false);

    private objectId: string | null = null;

    objectForm = this.formBuilder.nonNullable.group({
        name: [
            '',
            [
                Validators.required,
                Validators.minLength(3)
            ]
        ],

        color: [
            '',
            Validators.required
        ],

        price: [
            0,
            [
                Validators.required,
                Validators.min(0.01)
            ]
        ]
    });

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
                    this.objectForm.patchValue({
                        name: object.name,

                        color:
                            typeof object.data?.['color'] === 'string'
                                ? object.data['color']
                                : '',

                        price:
                            typeof object.data?.['price'] === 'number'
                                ? object.data['price']
                                : 0
                    });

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

    get name() {
        return this.objectForm.controls.name;
    }

    get color() {
        return this.objectForm.controls.color;
    }

    get price() {
        return this.objectForm.controls.price;
    }

    onSubmit(): void {
        if (this.objectForm.invalid) {
            this.objectForm.markAllAsTouched();
            return;
        }

        this.submitting.set(true);
        this.errorMessage.set('');

        const formValue =
            this.objectForm.getRawValue();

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