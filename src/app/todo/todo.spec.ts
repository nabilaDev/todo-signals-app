import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Todo } from './todo';
import { AuthStore } from '../auth/auth-store'; 
import { TodoStore } from './todo-store';
import { computed, signal } from '@angular/core';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { describe,it,expect,beforeEach,vi } from 'vitest';
import { filter } from 'rxjs';


describe('Todo', () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;

  // --- CONFIGURATION DU MOCK DYNAMIQUE ---
  const todosSignal = signal<any[]>([]);
  
  // Avec Vitest, on utilise vi.fn() pour créer des espions
  const mockTodoStore = {
    todos: todosSignal,
    filteredTodos: computed(() => todosSignal()),
    isEmpty: computed(() => todosSignal().length === 0),
    totalCount: computed(() => todosSignal().length),
    doneCount: computed(() => todosSignal().filter(t => t.done).length),
    filter: signal<'all' | 'active' | 'done'>('all'),
    
    addTodo: vi.fn((title: string) => {
      const newTodo = { id: Math.random().toString(), title, done: false };
      todosSignal.update(list => [...list, newTodo]);
    }),
    loadTodos: vi.fn(),
    setFilter: vi.fn(),
    setSearch: vi.fn()
  };

  const mockAuthStore = {
    user$: signal({ username: 'nabila' })
  };

  beforeEach(async () => {
 await TestBed.configureTestingModule({
      imports: [Todo, FormsModule, ReactiveFormsModule],
      providers: [
        { provide: TodoStore, useValue: mockTodoStore },
        { provide: AuthStore, useValue: mockAuthStore }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Todo);
    component = fixture.componentInstance;
    // Reset du signal et des mocks avant chaque test
    todosSignal.set([]);
    vi.clearAllMocks();
    fixture.detectChanges();
  });
// --- TES TESTS ---

  it('devrait ajouter une tâche et réinitialiser le champ "newTask"', () => {
    const testTask = 'Test avec Vitest';
    component.newTask = testTask;

    component.add(testTask);

    expect(mockTodoStore.addTodo).toHaveBeenCalledWith(testTask);
    expect(todosSignal().length).toBe(1);
    expect(component.newTask).toBe('');
  });

  it('ne devrait pas appeler le store si le titre est vide', () => {
    component.newTask = '   ';
    
    component.add(component.newTask);

    expect(mockTodoStore.addTodo).not.toHaveBeenCalled();
  });
});
