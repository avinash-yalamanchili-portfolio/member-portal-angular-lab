import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { SupportCasesComponent } from './support-cases.component';

describe('SupportCasesComponent', () => {
  beforeEach(async () => TestBed.configureTestingModule({ declarations: [SupportCasesComponent], imports: [CommonModule, FormsModule, RouterModule.forRoot([]), SharedModule] }).compileComponents());
  it('filters cases that need information', () => { const component = TestBed.createComponent(SupportCasesComponent).componentInstance; component.selectedStatus = 'Information needed'; expect(component.filteredCases.length).toBe(1); expect(component.filteredCases[0].relatedReference).toBe('DEMO-AUTH-004'); });
  it('searches case and related references', () => { const component = TestBed.createComponent(SupportCasesComponent).componentInstance; component.searchTerm = 'DEMO-CLM-004'; expect(component.filteredCases.length).toBe(1); });
});
