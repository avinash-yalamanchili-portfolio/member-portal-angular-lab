import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PortalDataService } from '../shared/portal-data.service';
import { SupportCaseStatus } from '../shared/portal.models';
import { StatusTone } from '../shared/status-badge/status-badge.component';

@Component({ standalone: false, selector: 'app-support-case-detail', templateUrl: './support-case-detail.component.html', styleUrl: './support-case-detail.component.scss' })
export class SupportCaseDetailComponent {
  readonly supportCase = this.portalData.getSupportCaseById(this.route.snapshot.paramMap.get('id') ?? '');
  constructor(private readonly route: ActivatedRoute, private readonly portalData: PortalDataService) {}
  tone(status: SupportCaseStatus): StatusTone { if (status === 'Resolved') return 'success'; if (status === 'Information needed') return 'warning'; if (status === 'Under review') return 'info'; return 'neutral'; }
}
