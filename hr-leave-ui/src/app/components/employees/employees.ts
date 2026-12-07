import { Component, OnInit } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-employees', standalone: false, templateUrl: './employees.html' })
export class Employees implements OnInit {
  list: any[] = []; depts: any[] = []; search = ''; editId: number | null = null; selected: any = null; msg = '';
  form: any = { employeeCode: '', firstName: '', lastName: '', email: '', phone: '', designation: '', joiningDate: '', departmentId: '', status: 'ACTIVE' };

  constructor(private api: HrApi) {}
  ngOnInit() { this.load(); this.api.getAll('departments').subscribe(d => this.depts = d); }
  load() { this.api.getAll('employees').subscribe(res => this.list = res); }

  save() {
    const payload = { ...this.form, department: { departmentId: Number(this.form.departmentId) } };
    const req = this.editId ? this.api.update('employees', this.editId, payload) : this.api.create('employees', payload);
    req.subscribe({
      next: () => { this.reset(); this.load(); this.msg = 'Employee saved!'; },
      error: err => this.msg = err.error?.message || 'Error saving employee'
    });
  }
  edit(e: any) { this.editId = e.employeeId; this.form = { ...e, departmentId: e.department?.departmentId }; }
  deactivate(id: number) {
    this.api.delete('employees', id).subscribe(() => { this.load(); this.msg = 'Employee deleted or marked INACTIVE!'; });
  }
  reset() { this.editId = null; this.form = { employeeCode: '', firstName: '', lastName: '', email: '', phone: '', designation: '', joiningDate: '', departmentId: '', status: 'ACTIVE' }; }
  get filtered() { return this.list.filter(e => JSON.stringify(e).toLowerCase().includes(this.search.toLowerCase())); }
}