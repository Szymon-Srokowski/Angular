import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent {
  newItem = '';

  items: string[] = [];

  add(): void {
    const value = this.newItem.trim();
    if (!value) {
      return;
    }
    this.items.push(value);
    this.newItem = '';
  }

  remove(index: number): void {
    this.items.splice(index, 1);
  }
}
