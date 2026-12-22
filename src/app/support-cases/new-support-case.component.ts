import { Component } from '@angular/core';
import { ClientStorageService } from '../shared/client-storage.service';
import { SupportCaseType } from '../shared/portal.models';

interface CaseDraft { type: SupportCaseType | ''; memberName: string; relatedReference: string; subject: string; details: string; desiredOutcome: string; contactPreference: string; attested: boolean; }

@Component({ standalone: false, selector: 'app-new-support-case', templateUrl: './new-support-case.component.html', styleUrl: './new-support-case.component.scss' })
export class NewSupportCaseComponent {
  private readonly draftKey = 'memberPortal.supportCaseDraft';
  step = 1; submitted = false; receipt = '';
  draft: CaseDraft = this.storage.get<CaseDraft>(this.draftKey, { type: '', memberName: 'Demo Member', relatedReference: '', subject: '', details: '', desiredOutcome: '', contactPreference: 'Secure message', attested: false });
  constructor(private readonly storage: ClientStorageService) {}
  get canContinue(): boolean { if (this.step === 1) return !!this.draft.type && !!this.draft.memberName; if (this.step === 2) return this.draft.subject.trim().length >= 5 && this.draft.details.trim().length >= 20; return this.draft.attested; }
  next(): void { if (!this.canContinue) return; this.saveDraft(); this.step = Math.min(3, this.step + 1); }
  back(): void { this.step = Math.max(1, this.step - 1); }
  saveDraft(): void { this.storage.set(this.draftKey, this.draft); }
  submit(): void { if (!this.canContinue) return; this.receipt = `DEMO-SUBMISSION-${new Date().getTime().toString().slice(-6)}`; this.submitted = true; this.storage.remove(this.draftKey); }
}
