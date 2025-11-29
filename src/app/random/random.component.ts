import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.component.html',
  styleUrl: './random.component.css',
})
export class RandomComponent {
  @Input() max = 10;

  current = 0;

  comment = '';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.current = this.randomService.getRandom(this.max);
    this.updateComment();
  }

  private updateComment(): void {
    if (this.current <= this.max * 0.5) {
      this.comment = 'Liczba jest mniejsza lub równa połowie maksimum.';
    } else {
      this.comment = 'Liczba jest większa niż połowa maksimum.';
    }
  }

  isLow(): boolean {
    return this.current <= this.max * 0.5;
  }
}
