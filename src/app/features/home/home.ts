import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Target, CircleCheck, TrendingUp, Zap } from 'lucide-angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly Target = Target;
  readonly CircleCheck = CircleCheck;
  readonly TrendingUp = TrendingUp;
  readonly Zap = Zap;
}
