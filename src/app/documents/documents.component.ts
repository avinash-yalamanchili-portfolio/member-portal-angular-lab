import { Component } from '@angular/core';
import { ClientStorageService } from '../shared/client-storage.service';
import { PortalDataService } from '../shared/portal-data.service';
import { DocumentCategory, MemberDocument } from '../shared/portal.models';

@Component({ standalone: false, selector: 'app-documents', templateUrl: './documents.component.html', styleUrl: './documents.component.scss' })
export class DocumentsComponent {
  readonly documents = this.portalData.getDocuments();
  selectedCategory: 'All' | DocumentCategory = 'All'; selectedMember = 'All members'; searchTerm = ''; savedOnly = false; newOnly = false;
  savedIds = this.storage.get<string[]>('memberPortal.savedDocuments', []);
  readIds = this.storage.get<string[]>('memberPortal.readDocuments', []);
  constructor(private readonly portalData: PortalDataService, private readonly storage: ClientStorageService) {}
  get members(): string[] { return ['All members', ...new Set(this.documents.map((item) => item.memberName))]; }
  get filteredDocuments(): MemberDocument[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.documents.filter((item) => (this.selectedCategory === 'All' || item.category === this.selectedCategory) && (this.selectedMember === 'All members' || item.memberName === this.selectedMember) && (!this.savedOnly || this.savedIds.includes(item.id)) && (!this.newOnly || (item.isNew && !this.readIds.includes(item.id))) && (!query || `${item.title} ${item.description} ${item.relatedReference ?? ''}`.toLowerCase().includes(query)));
  }
  isUnread(item: MemberDocument): boolean { return item.isNew && !this.readIds.includes(item.id); }
  openDocument(item: MemberDocument): void { if (!this.readIds.includes(item.id)) { this.readIds = [...this.readIds, item.id]; this.storage.set('memberPortal.readDocuments', this.readIds); } }
  toggleSaved(id: string, event: Event): void { event.stopPropagation(); this.savedIds = this.savedIds.includes(id) ? this.savedIds.filter((item) => item !== id) : [...this.savedIds, id]; this.storage.set('memberPortal.savedDocuments', this.savedIds); }
  clearFilters(): void { this.selectedCategory = 'All'; this.selectedMember = 'All members'; this.searchTerm = ''; this.savedOnly = false; this.newOnly = false; }
}
