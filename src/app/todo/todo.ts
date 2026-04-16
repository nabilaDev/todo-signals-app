import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthStore } from '../auth/auth-store';
import { TodoStore } from './todo-store';
import { OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-todo',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class Todo implements OnInit {
  newTask = '';
  constructor(public authStore: AuthStore, public store: TodoStore) {}
   setFilter(filter: 'all' | 'active' | 'done') {
    this.store.setFilter(filter);
  } 
  add(title: string) {
    if (!title.trim()) return;
    this.store.addTodo(this.newTask);
    this.newTask = '';
  }
  ngOnInit() {
    this.store.loadTodos();
  } 
 trackById(index: number, item: any) {
    return item.id;
  }
  setSearch(term: string) {
    this.store.setSearch(term);

  }

}
