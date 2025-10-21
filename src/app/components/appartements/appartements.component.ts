import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppartementService, Appartement } from '../../services/appartement.service';
import { RouterLink ,Router} from '@angular/router';   
import Swal from 'sweetalert2';

@Component({
  selector: 'app-appartements',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './appartements.component.html',
  styleUrls: ['./appartements.component.css'],
  
})
export class AppartementsComponent implements OnInit {
  appartements: Appartement[] = [];
  showAddForm = false;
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



    constructor(private appartementService: AppartementService,private router: Router  ) {}

  ngOnInit(): void {
    this.loadAppartements();
  }

  loadAppartements(): void {
    this.appartementService.getAppartements().subscribe({
      next: data => this.appartements = data,
      error: err => console.error('Erreur lors du chargement :', err)
    });
  }


   goToAddPage(): void {
    this.router.navigate(['/appartements/add']);
  }

  deleteAppartement(id?: number): void {
  if (!id) return;
  Swal.fire({
    title: "Confirmer la suppression ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Oui, supprimer",
    cancelButtonText: "Annuler",
  }).then((result) => {
    if (result.isConfirmed) {
      this.appartementService.deleteAppartement(id).subscribe({
        next: () => {
          Swal.fire("Supprimé !", "L’appartement a été supprimé.", "success");
          this.loadAppartements();
        },
      });
    }
  });
}

  editAppartement(app: Appartement): void {
    if (!app.id) return;
    this.router.navigate(['/appartements/edit', app.id]);
  }
}
