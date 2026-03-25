import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="users-list">
  <h2>Users</h2>
  <table>
    <thead>
      <tr>
        <th>Username</th>
        <th>Type</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let user of users">
        <td>{{ user.username }}</td>
        <td>{{ user.type }}</td>
        <td>{{ user.email || '-' }}</td>
      </tr>
    </tbody>
  </table>
</div>
  `,
  styles: [`
    .users-list { }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.75rem 0.5rem; }
  `]
})
export class Users {
  @Input() users: any[] = [];
}

