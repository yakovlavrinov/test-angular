import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com', active: true },
    { id: 2, name: 'Bob', email: 'bob@example.com', active: false },
    { id: 3, name: 'Charlie', email: 'charlie@example.com', active: true },
    { id: 4, name: 'Diana', email: 'diana@example.com', active: false }
  ];

  getUsers(): User[] {
    return this.users;
  }
}
