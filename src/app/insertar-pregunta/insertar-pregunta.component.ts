import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PreguntasService } from '../services/preguntas.service';

@Component({
  selector: 'app-insertar-pregunta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './insertar-pregunta.component.html'
})
export class InsertarPreguntaComponent {
  private fb = inject(FormBuilder);
  private preguntasService = inject(PreguntasService);
  private router = inject(Router);

  frmPregunta: FormGroup = this.fb.group({
    enunciado: ['', Validators.required],
    orden: ['', [Validators.required, Validators.min(1)]],
    peso: ['', [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.required]
  });

  guardar() {
    if (this.frmPregunta.invalid) return;

    this.preguntasService.insertar(this.frmPregunta.value).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error al insertar pregunta', err);
      }
    });
  }
}
