import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppartementService, Appartement } from '../../services/appartement.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-appartement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-appartement.component.html',
  styleUrls: ['./add-appartement.component.css']
})
export class AddAppartementComponent {
  newAppartement: Appartement = {
    title: '',
    description: '',
    address: '',
    city: '',
    rooms: 0,
    rent: 0,
    status: 'DISPONIBLE',
    urlPhoto: ''
  };

  constructor(private service: AppartementService, private router: Router) {}

  
 

  addAppartement(): void {
  this.service.addAppartement(this.newAppartement).subscribe({
    next: () => {
      Swal.fire({
        icon: 'success',
        title: 'Ajouté !',
        text: 'L’appartement a bien été ajouté.',
        timer: 2000,
        showConfirmButton: false
      });
      this.router.navigate(['/']);
    },
    error: err => console.error('Erreur ajout:', err)
  });
}

  cancel(): void {
    this.router.navigate(['/']);
  }
}
