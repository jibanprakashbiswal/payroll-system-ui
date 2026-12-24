
import { Routes } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { EmployeeManagementComponent } from './component/employee-management/employee-management.component';
import { PayrollManagementComponent } from './component/payroll-management/payroll-management.component';
import { EmployeeProfileComponent } from './component/employee-profile/employee-profile.component';
import { LeaveManagementComponent } from './component/leave-management/leave-management.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';

export const routes: Routes = [
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
	{ path: 'login', component: LoginComponent },
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'employee-management', component: EmployeeManagementComponent },
	{ path: 'payroll-management', component: PayrollManagementComponent },
	{ path: 'employee-profile/:id', component: EmployeeProfileComponent },
	{ path: 'leave-management', component: LeaveManagementComponent },
];
