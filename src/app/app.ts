import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FraudChecker } from './components/fraud-checker/fraud-checker';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FraudChecker],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
