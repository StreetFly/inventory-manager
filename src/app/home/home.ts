import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ObjectsService } from '../objects/objects.service';

@Component({
    selector: 'app-home',
    imports: [RouterLink],
    templateUrl: './home.html',
    styleUrl: './home.css'
})
export class Home implements OnInit {
    private readonly objectsService = inject(ObjectsService);

    publicCount = signal(0);
    inventoryCount = signal(0);
    loading = signal(true);

    ngOnInit(): void {
        this.loadStats();
    }

    loadStats(): void {
        let publicFinished = false;
        let inventoryFinished = false;

        const checkLoading = () => {
            if (publicFinished && inventoryFinished) {
                this.loading.set(false);
            }
        };

        this.objectsService.getPublicObjects().subscribe({
            next: (objects) => {
                this.publicCount.set(objects.length);
                publicFinished = true;
                checkLoading();
            },

            error: () => {
                publicFinished = true;
                checkLoading();
            }
        });

        this.objectsService.getInventoryObjects().subscribe({
            next: (objects) => {
                this.inventoryCount.set(objects.length);
                inventoryFinished = true;
                checkLoading();
            },

            error: () => {
                inventoryFinished = true;
                checkLoading();
            }
        });
    }
}