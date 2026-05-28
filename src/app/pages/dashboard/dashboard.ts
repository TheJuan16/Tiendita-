import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterModule], // Asegúrate de importar los módulos necesarios para el enrutamiento
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor() {
    console.log("hola");
  }

}
