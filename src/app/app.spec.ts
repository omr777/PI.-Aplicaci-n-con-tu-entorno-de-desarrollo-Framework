import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component'; // <--- 1. Apuntamos al nuevo archivo

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // <--- 2. Usamos la nueva clase AppComponent
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent); // <--- 3. Usamos la nueva clase
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Eliminé el test de 'should render title' porque borramos el HTML de bienvenida.
});