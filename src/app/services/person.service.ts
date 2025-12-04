import { Injectable } from '@angular/core';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private storageKey = 'persons';

  private loadPersons(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data) as Person[];
    } catch (e) {
      console.error('Błąd parsowania danych z localStorage', e);
      return [];
    }
  }

  private savePersons(persons: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(persons));
  }

  getAll(): Person[] {
    return this.loadPersons();
  }

  getByIndex(index: number): Person | undefined {
    const persons = this.loadPersons();
    return persons[index];
  }

  add(person: Person): void {
    const persons = this.loadPersons();
    persons.push(person);
    this.savePersons(persons);
  }

  delete(index: number): void {
    const persons = this.loadPersons();
    if (index < 0 || index >= persons.length) return;
    persons.splice(index, 1);
    this.savePersons(persons);
  }
}
