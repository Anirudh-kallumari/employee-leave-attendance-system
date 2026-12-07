import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Departments } from './components/departments/departments';
import { Employees } from './components/employees/employees';
import { LeaveTypes } from './components/leave-types/leave-types';
import { LeaveRequests } from './components/leave-requests/leave-requests';
import { Attendance } from './components/attendance/attendance';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'departments', component: Departments },
  { path: 'employees', component: Employees },
  { path: 'leave-types', component: LeaveTypes },
  { path: 'leave-requests', component: LeaveRequests },
  { path: 'attendance', component: Attendance }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }