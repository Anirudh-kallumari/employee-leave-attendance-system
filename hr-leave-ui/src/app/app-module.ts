import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Dashboard } from './components/dashboard/dashboard';
import { Departments } from './components/departments/departments';
import { Employees } from './components/employees/employees';
import { LeaveTypes } from './components/leave-types/leave-types';
import { LeaveRequests } from './components/leave-requests/leave-requests';
import { Attendance } from './components/attendance/attendance';

@NgModule({
  declarations: [
    App, Dashboard, Departments, Employees, LeaveTypes, LeaveRequests, Attendance
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App]
})
export class AppModule { }