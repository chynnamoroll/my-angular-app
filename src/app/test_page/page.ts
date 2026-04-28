// app.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div>
      <h1>{{ title }}</h1>
      <button (click)="changeTitle()">Change Title</button>
    </div>
  `,
  styles: ['h1 { color: blue; }']
})
export class AppComponent {
  title = 'Hello, Angular!';

 changeTitle() {
    this.title = 'Title changed!';
  }
}