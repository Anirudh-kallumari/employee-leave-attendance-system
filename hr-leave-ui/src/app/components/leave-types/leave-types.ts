import { Component, OnInit } from '@angular/core';
import { HrApi } from '../../services/hr-api';

@Component({ selector: 'app-leave-types', standalone: false, templateUrl: './leave-types.html' })
export class LeaveTypes implements OnInit {
  list: any[] = []; editId: number | null = null;
  form: any = { leaveCode: '', leaveName: '', annualQuota: 12, description: '', active: true };

  constructor(private api: HrApi) {}
  ngOnInit() { this.load(); }
  load() { this.api.getAll('leave-types').subscribe(res => this.list = res); }
  save() {
    const req = this.editId ? this.api.update('leave-types', this.editId, this.form) : this.api.create('leave-types', this.form);
    req.subscribe(() => { this.editId = null; this.form = { leaveCode: '', leaveName: '', annualQuota: 12, description: '', active: true }; this.load(); });
  }
  edit(lt: any) { this.editId = lt.leaveTypeId; this.form = { ...lt }; }
  del(id: number) { this.api.delete('leave-types', id).subscribe(() => this.load()); }
}