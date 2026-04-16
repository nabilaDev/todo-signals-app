import { Injectable, signal, computed } from '@angular/core';
import { AuthStore } from '../auth/auth-store';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
interface Todo {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoStore {

  private todos = signal<Todo[]>([]);
  public filter = signal<'all' | 'active' | 'done'>('all');
//filteredTodos$ = this.filter.asReadonly();
//filter$ = this.filter.asReadonly();
  todos$ = this.todos.asReadonly();
private search = signal('');
search$ = this.search.asReadonly();
  constructor(private authStore: AuthStore) {}

  // 🔥 charger les todos du user
  loadTodos() {
    const user = this.authStore.user$();
    if (!user) return;

    const data = localStorage.getItem(`todos_${user.id}`);
    this.todos.set(data ? JSON.parse(data) : []);
  }
private searchDebounced$ = toObservable(this.search).pipe(
  debounceTime(300),
  distinctUntilChanged()
);

private searchDebounced = toSignal(this.searchDebounced$, { initialValue: '' });
  // 🔥 sauvegarder
  private save() {
    const user = this.authStore.user$();
    if (!user) return;

    localStorage.setItem(`todos_${user.id}`, JSON.stringify(this.todos()));
  }

  addTodo(title: string) {
    const newTodo = {
      id: Date.now(),
      title,
      done: false
    };

    this.todos.set([...this.todos(), newTodo]);
    this.save();
  }

  toggleTodo(id: number) {
    this.todos.set(
      this.todos().map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
    this.save();
  }

  deleteTodo(id: number) {
    this.todos.set(this.todos().filter(t => t.id !== id));
    this.save();
  }
filteredTodos = computed(() => {
  const todos = this.todos();
  const filter = this.filter();
  const search = this.searchDebounced().toLowerCase();
  let result = todos;

  // Apply status filter
  switch (filter) {
    case 'active':
      result = result.filter(t => !t.done);
      break;
    case 'done':
      result = result.filter(t => t.done);
      break;
  }

  // Apply search filter
  if (search) {
    result = result.filter(t =>
      t.title.toLowerCase().includes(search)
    );
  }

  return result;
});
  
  doneCount = computed(() =>
    this.todos().filter(t => t.done).length
  );

  totalCount = computed(() =>
    this.todos().length
  );
  setFilter(filter: 'all' | 'active' | 'done') {
  this.filter.set(filter);

}
setSearch(term: string) { 
this.search.set(term);


}
}