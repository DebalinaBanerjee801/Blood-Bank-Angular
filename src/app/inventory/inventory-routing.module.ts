import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DynamicMenuComponent } from './dynamic-menu/dynamic-menu.component';
import { DynamicUserNameComponent } from './dynamic-user-name/dynamic-user-name.component';
import { HospitalComponent } from './master/hospital/hospital.component';
import { PersonnelComponent } from './master/personnel/personnel.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SupproterComponent } from './master/supproter/supproter.component';
import { MasterLayComponent } from './master-lay/master-lay.component';
import { AddEmployeeComponent } from './master/add-employee/add-employee.component';
import { UserComponent } from './admin/user/user.component';
import { UserAccessComponent } from './admin/user-access/user-access.component';


const routes: Routes = [
  {
    path:'',component:MasterLayComponent,
    children:[
      { path: '', redirectTo: 'user', pathMatch: 'full'},
      { path: 'dynamic-user-name', component: DynamicUserNameComponent },
      { path: 'dynamic-menu', component: DynamicMenuComponent },
      { path: 'hospital', component: HospitalComponent },
      { path: 'personnel', component: PersonnelComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'supproter', component: SupproterComponent },
      { path: 'addemployee', component: AddEmployeeComponent },
      { path: 'user', component: UserComponent },
      { path: 'user-access', component: UserAccessComponent },
      

     
    ]
  }
  
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryRoutingModule { }
