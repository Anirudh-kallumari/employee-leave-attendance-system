import { Component, OnInit } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-departments', standalone: false, templateUrl: './departments.html' })
export class Departments implements OnInit {
  list: any[] = []; search = ''; editId: number | null = null; msg = '';
  form: any = { departmentCode: '', departmentName: '', location: '', active: true };

  constructor(private api: HrApi) {}
  ngOnInit() { this.load(); }
  load() { this.api.getAll('departments').subscribe(res => this.list = res); }

  save() {
    const req = this.editId ? this.api.update('departments', this.editId, this.form) : this.api.create('departments', this.form);
    req.subscribe({
      next: () => { this.reset(); this.load(); this.msg = 'Saved successfully!'; },
      error: err => this.msg = err.error?.message || 'Error saving department'
    });
  }
  edit(d: any) { this.editId = d.departmentId; this.form = { ...d }; }
  del(id: number) {
    this.api.delete('departments', id).subscribe({
      next: () => { this.load(); this.msg = 'Deleted!'; },
      error: err => this.msg = err.error?.message || 'Cannot delete department with employees'
    });
  }
  reset() { this.editId = null; this.form = { departmentCode: '', departmentName: '', location: '', active: true }; }
  get filtered() { return this.list.filter(d => JSON.stringify(d).toLowerCase().includes(this.search.toLowerCase())); }
}