import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,                
  imports: [CommonModule, FormsModule], 
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users: User[] = [];
  searchTerm = '';
  filter: 'all' | 'active' | 'inactive' = 'all';
  selectedEmail: string | null = null;

  constructor(private userService: UserService) {
    this.users = this.userService.getUsers();
  }

  get filteredUsers(): User[] {
    return this.users
      .filter(user =>
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
      .filter(user => {
        if (this.filter === 'active') return user.active;
        if (this.filter === 'inactive') return !user.active;
        return true;
      });
  }

  selectUser(user: User) {
    this.selectedEmail = user.email;
  }
}


