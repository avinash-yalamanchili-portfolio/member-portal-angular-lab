import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { DocumentsComponent } from './documents.component';

describe('DocumentsComponent', () => {
  beforeEach(async () => { localStorage.clear(); await TestBed.configureTestingModule({ declarations: [DocumentsComponent], imports: [CommonModule, FormsModule] }).compileComponents(); });
  afterEach(() => localStorage.clear());
  it('filters authorization documents', () => { const component = TestBed.createComponent(DocumentsComponent).componentInstance; component.selectedCategory = 'Authorizations'; expect(component.filteredDocuments.length).toBe(1); });
  it('marks a new document as read', () => { const component = TestBed.createComponent(DocumentsComponent).componentInstance; const document = component.documents[0]; expect(component.isUnread(document)).toBeTrue(); component.openDocument(document); expect(component.isUnread(document)).toBeFalse(); });
});
