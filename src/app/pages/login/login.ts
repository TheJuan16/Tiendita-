import { ChangeDetectionStrategy, Component, signal, inject, ChangeDetectorRef } from '@angular/core'; // 👈 Añade inject y ChangeDetectorRef
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  // Inyectamos el detector de cambios para que OnPush funcione con procesos asíncronos
  private cdr = inject(ChangeDetectorRef); 

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  onSubmit(form: NgForm) {
    if (form.invalid) {
      this.errorMessage.set('Por favor, rellena todos los campos correctamente.');
      return;
    }

    const { email, password } = form.value;
    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Simulación de petición HTTP
    setTimeout(() => {
      this.isLoading.set(false);
      
      if (email === 'user@example.com' && password === '123456') {
        alert('¡Inicio de sesión exitoso!');
      } else {
        this.errorMessage.set('Credenciales incorrectas. Inténtalo de nuevo.');
      }

      // 👈 ¡ESTO ES CLAVE PARA ONPUSH! 
      // Le dice a Angular: "Oye, cambié los datos dentro del setTimeout, por favor redibuja la pantalla ahora".
      this.cdr.markForCheck(); 
    }, 1500);
  }
}