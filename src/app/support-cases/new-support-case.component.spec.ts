import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { NewSupportCaseComponent } from './new-support-case.component';

describe('NewSupportCaseComponent', () => {
  beforeEach(async () => { localStorage.clear(); await TestBed.configureTestingModule({ declarations: [NewSupportCaseComponent], imports: [CommonModule, FormsModule, RouterModule.forRoot([])] }).compileComponents(); });
  afterEach(() => localStorage.clear());
  it('requires case type before continuing', () => { const component = TestBed.createComponent(NewSupportCaseComponent).componentInstance; expect(component.canContinue).toBeFalse(); component.draft.type = 'Grievance'; expect(component.canContinue).toBeTrue(); });
  it('persists and restores a draft', () => { const first = TestBed.createComponent(NewSupportCaseComponent).componentInstance; first.draft.type = 'Claim appeal'; first.draft.subject = 'Review request'; first.saveDraft(); const restored = TestBed.createComponent(NewSupportCaseComponent).componentInstance; expect(restored.draft.type).toBe('Claim appeal'); expect(restored.draft.subject).toBe('Review request'); });
});
