import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ListaTareaComponent } from './Componentes/lista-tarea/lista-tarea.component';
import { DetalleTareaComponent } from './Componentes/detalle-tarea/detalle-tarea.component';
import { RegistroTareaComponent } from './Componentes/registro-tarea/registro-tarea.component';
;

export const routes: Routes = [
    {
        path: '', component: HomeComponent
    },
    {
        path: 'tareas', component: ListaTareaComponent
    },
    {
        path: 'detalles', component: DetalleTareaComponent
    },
    {
        path: 'agregar-tarea', component: RegistroTareaComponent
    },
    
    

];
