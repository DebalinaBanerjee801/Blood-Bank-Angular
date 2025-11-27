import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventoryRoutingModule } from './inventory-routing.module';
import { MasterLayComponent } from './master-lay/master-lay.component';
import { DynamicMenuComponent } from './dynamic-menu/dynamic-menu.component';
import { DynamicUserNameComponent } from './dynamic-user-name/dynamic-user-name.component';
import { HospitalComponent } from './master/hospital/hospital.component';
import { PersonnelComponent } from './master/personnel/personnel.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SupproterComponent } from './master/supproter/supproter.component';
import { AddEmployeeComponent } from './master/add-employee/add-employee.component';
import { UserAccessComponent } from './admin/user-access/user-access.component';
import { UserComponent } from './admin/user/user.component';


@NgModule({
  declarations: [
    MasterLayComponent,
    DynamicMenuComponent,
    DynamicUserNameComponent,
    HospitalComponent,
    PersonnelComponent,
    DashboardComponent,
    SupproterComponent,
    AddEmployeeComponent,
    UserAccessComponent,
    UserComponent
  ],
  imports: [
    CommonModule,
    InventoryRoutingModule
  ]
})
export class InventoryModule { }
