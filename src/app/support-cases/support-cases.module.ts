import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { NewSupportCaseComponent } from './new-support-case.component';
import { SupportCaseDetailComponent } from './support-case-detail.component';
import { SupportCasesComponent } from './support-cases.component';

@NgModule({
  declarations: [SupportCasesComponent, SupportCaseDetailComponent, NewSupportCaseComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild([
      { path: '', component: SupportCasesComponent, title: 'Appeals and Grievances | Member Portal' },
      { path: 'new', component: NewSupportCaseComponent, title: 'New Support Case | Member Portal' },
      { path: ':id', component: SupportCaseDetailComponent, title: 'Support Case Details | Member Portal' }
    ])
  ]
})
export class SupportCasesModule {}
