import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  ArrowLeft,
  Plus,
  CircleCheck,
  Circle,
  Trash2,
  TrendingUp,
} from 'lucide-angular';

interface Habit {
  id: string;
  name: string;
  description: string;
  streak: number;
  completedToday: boolean;
  totalDays: number;
}

@Component({
  selector: 'app-habits-page',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink, FormsModule],
  templateUrl: './habits-page.html',
})
export class HabitsPage {
  readonly ArrowLeft = ArrowLeft;
  readonly Plus = Plus;
  readonly CircleCheck = CircleCheck;
  readonly Circle = Circle;
  readonly Trash2 = Trash2;
  readonly TrendingUp = TrendingUp;

  habits: Habit[] = [
    {
      id: '1',
      name: 'Ejercicio matutino',
      description: '30 minutos de ejercicio',
      streak: 5,
      completedToday: false,
      totalDays: 12,
    },
    {
      id: '2',
      name: 'Leer',
      description: 'Leer 20 páginas',
      streak: 3,
      completedToday: false,
      totalDays: 8,
    },
  ];

  newHabitName = '';
  newHabitDescription = '';
  isDialogOpen = false;

  get completedToday(): number {
    return this.habits.filter((h) => h.completedToday).length;
  }

  get totalHabits(): number {
    return this.habits.length;
  }

  get completionRate(): number {
    return this.totalHabits > 0 ? (this.completedToday / this.totalHabits) * 100 : 0;
  }

  toggleHabit(id: string): void {
    this.habits = this.habits.map((habit) => {
      if (habit.id === id) {
        const newCompletedToday = !habit.completedToday;
        return {
          ...habit,
          completedToday: newCompletedToday,
          streak: newCompletedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1),
          totalDays: newCompletedToday ? habit.totalDays + 1 : habit.totalDays,
        };
      }
      return habit;
    });
  }

  addHabit(): void {
    if (this.newHabitName.trim()) {
      const newHabit: Habit = {
        id: Date.now().toString(),
        name: this.newHabitName,
        description: this.newHabitDescription,
        streak: 0,
        completedToday: false,
        totalDays: 0,
      };
      this.habits = [...this.habits, newHabit];
      this.newHabitName = '';
      this.newHabitDescription = '';
      this.isDialogOpen = false;
    }
  }

  deleteHabit(id: string): void {
    this.habits = this.habits.filter((habit) => habit.id !== id);
  }

  openDialog(): void {
    this.isDialogOpen = true;
  }

  closeDialog(): void {
    this.isDialogOpen = false;
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.addHabit();
    }
  }
}
