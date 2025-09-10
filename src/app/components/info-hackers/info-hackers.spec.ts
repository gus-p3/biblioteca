import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoHackers } from './info-hackers';

describe('InfoHackers', () => {
  let component: InfoHackers;
  let fixture: ComponentFixture<InfoHackers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InfoHackers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoHackers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
