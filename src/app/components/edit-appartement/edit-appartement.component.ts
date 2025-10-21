import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AppartementService, Appartement } from '../../services/appartement.service';

@Component({
  selector: 'app-edit-appartement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-appartement.component.html',
  styleUrls: ['./edit-appartement.component.css']
})
export class EditAppartementComponent implements OnInit {
  appartement: Appartement = {
    title: '',
    description: '',
    address: '',
    city: '',
    rooms: 0,
    rent: 0,
    status: 'AVAILABLE',
    urlPhoto: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appartementService: AppartementService
  ) {}
  
goBack(): void {
  this.router.navigate(['/']);
}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.appartementService.getAppartementById(id).subscribe({
      next: data => this.appartement = data,
      error: err => console.error('Erreur chargement:', err)
    });
  }

  updateAppartement(): void {
    if (!this.appartement.id) return;

    this.appartementService.updateAppartement(this.appartement.id, this.appartement).subscribe({
      next: () => {
        alert('✅ Appartement mis à jour avec succès');
        this.router.navigate(['/']); 
      },
      error: err => console.error('Erreur update:', err)
    });
  }
}
