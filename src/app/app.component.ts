import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  isLoggedIn = true;
  title = 'angular-migration-challenge';
  
  // ❌ Legacy reactive pattern instead of native Angular 20 Signals
  private tasksSubject = new BehaviorSubject<string[]>(['Setup Project', 'Run things', 'Verify things...']);
  tasks: string[] = [];

  constructor() {
    this.tasksSubject.subscribe(t => this.tasks = t);
  }
}
