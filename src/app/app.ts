import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
  styles: []  // ← CAMBIADO de styleUrl a styles
})
export class AppComponent {
  title = 'fronted';
}