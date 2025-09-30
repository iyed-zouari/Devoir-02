import { Routes } from '@angular/router';
import { EquipesComponent } from './equipes/equipes.component';
import { AddEquipeComponent } from './add-equipe/add-equipe.component';
import { UpdateEquipeComponent } from './update-equipe/update-equipe.component';
import { RechercheParLeagueComponent } from './recherche-par-league/recherche-par-league.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeLeaguesComponent } from './liste-leagues/liste-leagues.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { equipeGuard } from './services/equipe.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
export const routes: Routes = [
  {path: 'equipes',component: EquipesComponent},
  {path:'add-equipe',component: AddEquipeComponent,canActivate:[canActivateAuthRole],data:{role:'ADMIN'}},
  {path:'',redirectTo:'equipes',pathMatch:'full'},
  {path:'updateEquipe/:id',component: UpdateEquipeComponent,canActivate:[canActivateAuthRole],data:{role:'ADMIN'}},
  {path:'rechercheParLeague',component:RechercheParLeagueComponent},
  {path:'rechercheParNom',component:RechercheParNomComponent},
  {path:'listeLeagues',component:ListeLeaguesComponent,canActivate:[canActivateAuthRole],data:{role:'ADMIN'}},
  {path: 'login', component: LoginComponent},
  {path: 'app-forbidden', component: ForbiddenComponent},
  {path:'register',component:RegisterComponent},
  {path:'verifEmail',component:VerifEmailComponent},
 { path: 'profile', component: UserProfileComponent },
 { path: 'forbidden', component: ForbiddenComponent } 
];
