import { Routes } from '@angular/router';
import { AppartementsComponent } from './components/appartements/appartements.component';
import { AddAppartementComponent } from './components/add-appartement/add-appartement.component';
import { EditAppartementComponent } from './components/edit-appartement/edit-appartement.component';
import { AppartementDetailComponent } from './components/appartement-detail/appartement-detail.component';
import { AProposComponent } from './components/a-propos.component';
export const routes: Routes = [
  { path: '', redirectTo: 'appartements', pathMatch: 'full' },
  { path: 'appartements', component: AppartementsComponent },
  { path: 'appartements/add', component: AddAppartementComponent },
  { path: 'appartements/edit/:id', component: EditAppartementComponent },
  { path: 'appartements/:id', component: AppartementDetailComponent },
  { path: 'a-propos', component: AProposComponent } ,
  { path: '**', redirectTo: 'appartements' }
    
];
