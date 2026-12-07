import { Component, OnInit } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-attendance', standalone: false, templateUrl: './attendance.html' })
export class Attendance implements OnInit {
  list: any[] = []; emps: any[] = []; filterEmp = ''; msg = ''; err = '';
  form: any = { employeeId: '', attendanceDate: '', checkIn: '09:00', checkOut: '18:00', attendanceStatus: 'PRESENT', remarks: '' };

  constructor(private api: HrApi) {}
  ngOnInit() { this.load(); this.api.getAll('employees').subscribe(e => this.emps = e); }
  load() { this.api.getAll('attendance').subscribe(res => this.list = res); }

  save() {
    this.msg = ''; this.err = '';
    const payload = {
      employee: { employeeId: Number(this.form.employeeId) },
      attendanceDate: this.form.attendanceDate, checkIn: this.form.checkIn, checkOut: this.form.checkOut,
      attendanceStatus: this.form.attendanceStatus, remarks: this.form.remarks
    };
    this.api.create('attendance', payload).subscribe({
      next: () => { this.msg = 'Attendance recorded!'; this.load(); },
      error: e => this.err = e.error?.message || 'Duplicate attendance for this employee & date!'
    });
  }

  get filtered() {
    return this.filterEmp ? this.list.filter(a => a.employee?.employeeId == this.filterEmp) : this.list;
  }
}