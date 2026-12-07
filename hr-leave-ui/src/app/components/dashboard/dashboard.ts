import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-dashboard', standalone: false, templateUrl: './dashboard.html' })
export class Dashboard implements OnInit {
  depts = 0; emps = 0; pendingLeaves = 0; presentToday = 0;
  recentLeaves: any[] = [];

  constructor(private api: HrApi, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.getAll('departments').subscribe(d => { this.depts = d.length; this.cdr.detectChanges(); });
    this.api.getAll('employees').subscribe(e => { this.emps = e.filter(x => x.status === 'ACTIVE').length; this.cdr.detectChanges(); });
    this.api.getAll('leave-requests').subscribe(l => {
      this.pendingLeaves = l.filter(x => x.status === 'PENDING').length;
      this.recentLeaves = l.slice(-5).reverse();
      this.cdr.detectChanges();
    });
    const today = new Date().toISOString().split('T')[0];
    this.api.getAll('attendance').subscribe(a => {
      this.presentToday = a.filter(x => x.attendanceDate === today && x.attendanceStatus === 'PRESENT').length;
      this.cdr.detectChanges();
    });
  }
}