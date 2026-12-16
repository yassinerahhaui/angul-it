import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GridCaptcha } from './grid-captcha';

describe('GridCaptcha', () => {
  let component: GridCaptcha;
  let fixture: ComponentFixture<GridCaptcha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridCaptcha],
    }).compileComponents();

    fixture = TestBed.createComponent(GridCaptcha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
