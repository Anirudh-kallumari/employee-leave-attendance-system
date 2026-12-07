import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-leave-requests', standalone: false, templateUrl: './leave-requests.html' })
export class LeaveRequests implements OnInit {
  list: any[] = []; emps: any[] = []; types: any[] = []; msg = ''; err = '';
  form: any = { employeeId: '', leaveTypeId: '', fromDate: '', toDate: '', reason: '' };

  constructor(private api: HrApi, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.load();
    this.api.getAll('employees').subscribe(e => { this.emps = e; this.cdr.detectChanges(); });
    this.api.getAll('leave-types').subscribe(t => { this.types = t; this.cdr.detectChanges(); });
  }
  load() { this.api.getAll('leave-requests').subscribe(res => { this.list = res; this.cdr.detectChanges(); }); }

  submit() {
    this.msg = ''; this.err = '';
    const payload = {
      employee: { employeeId: Number(this.form.employeeId) },
      leaveType: { leaveTypeId: Number(this.form.leaveTypeId) },
      fromDate: this.form.fromDate, toDate: this.form.toDate, reason: this.form.reason
    };
    this.api.create('leave-requests', payload).subscribe({
      next: () => { this.msg = 'Leave request submitted!'; this.form = { employeeId: '', leaveTypeId: '', fromDate: '', toDate: '', reason: '' }; this.load(); this.cdr.detectChanges(); },
      error: e => { this.err = e.error?.message || 'Rejected: Overlapping dates or invalid range'; this.cdr.detectChanges(); }
    });
  }

  updateStatus(id: number, status: string) {
    this.api.update('leave-requests', id, { status, reviewedBy: 'HR Admin', reviewRemarks: status + ' via HR Portal' })
      .subscribe(() => { this.msg = `Request marked ${status}`; this.load(); this.cdr.detectChanges(); });
  }
}