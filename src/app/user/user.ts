import { Component, signal, Input, input } from '@angular/core';
import { DUMMY_USERS } from '../data/dummyData';

interface User {
  avatar: string;
  name: string;
  id: string;
}


@Component({
  selector: 'user-component',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
  standalone: true
})
export class UserComponent {
  public selectedUser = signal(DUMMY_USERS[0])
  @Input({required: true}) user!: User;
  // @Input({required: true}) name: User;
  avatar = input('Default text');

  get imagePath() {
    return 'assets/' +  this.selectedUser().avatar;
  }

  onHandleClick() {
    console.log('Click')
    this.selectedUser.set(DUMMY_USERS[1])
  }



}