import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SavedService } from '../saved.service';
import { SavedItem } from '../saved.model';

@Component({
    selector: 'app-saved-list',
    imports: [RouterLink],
    templateUrl: './saved-list.html',
    styleUrl: './saved-list.css'
})
export class SavedList implements OnInit {
    private readonly savedService = inject(SavedService);

    savedItems = signal<SavedItem[]>([]);
    loading = signal(true);
    errorMessage = signal('');

    ngOnInit(): void {
        this.loadSavedItems();
    }

    loadSavedItems(): void {
        this.loading.set(true);
        this.errorMessage.set('');

        this.savedService.getSavedItems().subscribe({
            next: (items) => {
                this.savedItems.set(items);
                this.loading.set(false);
            },

            error: (error) => {
                console.error('Saved items error:', error);

                this.errorMessage.set(
                    'Unable to load saved items'
                );

                this.loading.set(false);
            }
        });
    }

    removeSavedItem(id: number): void {
        this.savedService.deleteSavedItem(id).subscribe({
            next: () => {
                this.loadSavedItems();
            },

            error: (error) => {
                console.error('Remove saved item error:', error);

                this.errorMessage.set(
                    'Unable to remove saved item'
                );
            }
        });
    }
}