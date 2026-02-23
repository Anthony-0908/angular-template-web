import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScreenService {
  private readonly bp = inject(BreakpointObserver)
  public readonly isMobile = toSignal(
    this.bp.observe(Breakpoints.HandsetPortrait)
    .pipe(
      map(val => val.matches)
    ), 
    { initialValue: false }
  )
  public readonly isDesktop = toSignal(
    this.bp.observe(Breakpoints.WebLandscape)
    .pipe(
      map(val => val.matches)
    ),
    { initialValue: false }
  )
  constructor() {}
}
