import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IPregunta } from '../interfaces/ipregunta';
import { PreguntasService } from '../services/preguntas.service';

@Component({
  selector: 'app-preguntas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './preguntas.component.html'
})
export class PreguntasComponent implements OnInit {
  preguntas: IPregunta[] = [];
  private preguntasService = inject(PreguntasService);

  ngOnInit(): void {
    this.cargarPreguntas();
  }

  cargarPreguntas() {
    this.preguntasService.todos().subscribe({
      next: (data) => {
        this.preguntas = data;
      },
      error: (err) => {
        console.error('Error al cargar preguntas', err);
      }
    });
  }

  eliminarPregunta(id: number | undefined) {
    if (!id) return;
    if (confirm('¿Está seguro de eliminar esta pregunta?')) {
      this.preguntasService.eliminar(id).subscribe({
        next: () => {
          this.cargarPreguntas();
        },
        error: (err) => {
          console.error('Error al eliminar pregunta', err);
        }
      });
    }
  }
}
