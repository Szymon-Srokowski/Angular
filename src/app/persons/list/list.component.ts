import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Person } from '../../models/person';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent implements OnInit {
  persons: Person[] = [];

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.personService.getAll().subscribe({
      next: (data) => {
        this.persons = data;
      },
      error: (err) => {
        console.error('Błąd pobierania osób', err);
      },
    });
  }

  delete(person: Person): void {
    if (!person.id) {
      return;
    }
    this.personService.delete(person.id).subscribe({
      next: () => this.loadData(),
      error: (err) => console.error('Błąd usuwania osoby', err),
    });
  }
}
