import { Component, Input } from '@angular/core';
import { FormControl, FormsModule } from '@angular/forms';
import { TareaService } from '../../Servicio/tarea.service';
import { Tarea } from '../../Interface/tarea';

@Component({
  selector: 'app-lista-tarea',
  imports: [FormsModule],
  templateUrl: './lista-tarea.component.html',
  styleUrl: './lista-tarea.component.css'
})
export class ListaTareaComponent {
  @Input() tareas: Tarea[] = [];
  
    
  }

