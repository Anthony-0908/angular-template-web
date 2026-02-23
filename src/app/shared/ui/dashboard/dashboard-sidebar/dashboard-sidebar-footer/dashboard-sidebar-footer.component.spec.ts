import { ComponentFixture, TestBed } from '@angular/core/testing'

import { DashboardSidebarFooterComponent } from './dashboard-sidebar-footer.component'

describe('DashboardSidebarFooterComponent', () => {
  let component: DashboardSidebarFooterComponent
  let fixture: ComponentFixture<DashboardSidebarFooterComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSidebarFooterComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(DashboardSidebarFooterComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
