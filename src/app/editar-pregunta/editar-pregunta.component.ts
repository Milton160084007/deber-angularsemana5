import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PreguntasService } from '../services/preguntas.service';

@Component({
  selector: 'app-editar-pregunta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './editar-pregunta.component.html'
})
export class EditarPreguntaComponent implements OnInit {
  private fb = inject(FormBuilder);
  private preguntasService = inject(PreguntasService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  idPregunta!: number;

  frmPregunta: FormGroup = this.fb.group({
    enunciado: ['', Validators.required],
    orden: ['', [Validators.required, Validators.min(1)]],
    peso: ['', [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.required]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idPregunta = parseInt(id, 10);
      this.cargarDatos(this.idPregunta);
    } else {
      this.router.navigate(['/']);
    }
  }

  cargarDatos(id: number) {
    this.preguntasService.uno(id).subscribe({
      next: (data) => {
        this.frmPregunta.patchValue(data);
      },
      error: (err) => {
        console.error('Error al cargar la pregunta', err);
        this.router.navigate(['/']);
      }
    });
  }

  guardar() {
    if (this.frmPregunta.invalid) return;

    this.preguntasService.actualizar(this.idPregunta, this.frmPregunta.value).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error al actualizar pregunta', err);
      }
    });
  }
}
