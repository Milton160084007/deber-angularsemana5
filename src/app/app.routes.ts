import { Routes } from '@angular/router';
import { PreguntasComponent } from './preguntas/preguntas.component';
import { InsertarPreguntaComponent } from './insertar-pregunta/insertar-pregunta.component';
import { EditarPreguntaComponent } from './editar-pregunta/editar-pregunta.component';

export const routes: Routes = [
    { path: '', component: PreguntasComponent },
    { path: 'insertar', component: InsertarPreguntaComponent },
    { path: 'editar/:id', component: EditarPreguntaComponent },
    { path: '**', redirectTo: '' }
];
