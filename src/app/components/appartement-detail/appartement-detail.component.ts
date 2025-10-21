import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppartementService, Appartement } from '../../services/appartement.service';

@Component({
  selector: 'app-appartement-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './appartement-detail.component.html',
  styleUrls: ['./appartement-detail.component.css']
})
export class AppartementDetailComponent implements OnInit {
  appartement?: Appartement;

  constructor(
    private route: ActivatedRoute,
    private appartementService: AppartementService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.appartementService.getAppartementById(id).subscribe({
      next: data => this.appartement = data,
      error: err => console.error('Erreur chargement détail :', err)
    });
  }
}
