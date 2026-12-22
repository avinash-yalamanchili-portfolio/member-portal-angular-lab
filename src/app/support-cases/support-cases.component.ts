import { Component } from '@angular/core';
import { PortalDataService } from '../shared/portal-data.service';
import { SupportCase, SupportCaseStatus } from '../shared/portal.models';
import { StatusTone } from '../shared/status-badge/status-badge.component';

@Component({ standalone: false, selector: 'app-support-cases', templateUrl: './support-cases.component.html', styleUrl: './support-cases.component.scss' })
export class SupportCasesComponent {
  readonly cases = this.portalData.getSupportCases();
  readonly statuses: Array<'All' | SupportCaseStatus> = ['All', 'Submitted', 'Under review', 'Information needed', 'Resolved'];
  selectedStatus: 'All' | SupportCaseStatus = 'All';
  searchTerm = '';
  constructor(private readonly portalData: PortalDataService) {}
  get filteredCases(): SupportCase[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.cases.filter((item) => (this.selectedStatus === 'All' || item.status === this.selectedStatus) && (!query || `${item.subject} ${item.type} ${item.id} ${item.relatedReference}`.toLowerCase().includes(query)));
  }
  get attentionCount(): number { return this.cases.filter((item) => item.status === 'Information needed').length; }
  tone(status: SupportCaseStatus): StatusTone { if (status === 'Resolved') return 'success'; if (status === 'Information needed') return 'warning'; if (status === 'Under review') return 'info'; return 'neutral'; }
}
