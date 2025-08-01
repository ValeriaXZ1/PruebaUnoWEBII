import { Component, OnInit } from '@angular/core';
import { TareaService } from '../../Servicio/tarea.service';
import { Tarea } from '../../Interface/tarea';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-registro-tarea',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './registro-tarea.component.html',
  styleUrl: './registro-tarea.component.css'
})
export class RegistroTareaComponent {

  tarea: Tarea[] = [];

  titulo: string = '';
  descripcion: string = '';
  fecha: Date | null = null;

  constructor(private servicioTarea: TareaService) {}

  guardarTarea(formulario:any){
    this.servicioTarea.postTarea(formulario.value).subscribe
  }
}

  
