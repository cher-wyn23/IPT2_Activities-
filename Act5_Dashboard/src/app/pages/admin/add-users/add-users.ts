import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="add-users">
  <h2>Account details</h2>
  <form (ngSubmit)="addUser()">
    <input [(ngModel)]="username" name="username" placeholder="Username">
    <input [(ngModel)]="password" name="password" type="password" placeholder="Password">
    <button type="submit">Save changes</button>
  </form>
</div>
  `,
  styles: [`
    .add-users { }
    input { display: block; margin: 0.5rem 0; padding: 0.5rem; width: 100%; }
  `]
})
export class AddUsers {
  username = '';
  password = '';
  addUser() { console.log('Add user', this.username); }
}
