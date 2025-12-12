import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

describe('App - Promedio de 3 numeros', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    // configura el entorno de pruebas
    await TestBed.configureTestingModule({
      imports: [App, FormsModule]
    })
    .compileComponents();

    // crea el componente
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Prueba 1
  it('Verifica que el input num1 se asigne correctamente (.toEqual)', () => {
    // busca el input
    const input = fixture.debugElement.query(By.css('#num1')).nativeElement;

    // simula escritura
    input.value = '10';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    // revisa el valor
    expect(component.num1).toEqual(10);
  });

  // Prueba 2
  it('Verifica que el resultado del promedio sea mayor que 0 (.toBeGreaterThan)', () => {
    // asigna valores
    component.num1 = 10;
    component.num2 = 20;
    component.num3 = 30;

    // ejecuta la funcion
    component.calcularPromedio();

    // valida que sea positivo
    expect(component.resultado).toBeGreaterThan(0);
  });

  // Prueba 3
  it('Verifica que el parrafo muestre la palabra "Resultado" (.toMatch)', () => {
    // busca el parrafo
    const p = fixture.debugElement.query(By.css('#resultado')).nativeElement;

    // valida el texto
    expect(p.textContent).toMatch(/Resultado/);
  });

  // Prueba 4
  it('Verifica que el boton exista en el DOM (.toBeTruthy)', () => {
    // busca el boton
    const button = fixture.debugElement.query(By.css('#btnPromedio')).nativeElement;

    // valida que exista
    expect(button).toBeTruthy();
  });

  // Prueba 5
  it('Verifica que el titulo contenga el texto correcto (.toContain)', () => {
    // busca el titulo
    const h1 = fixture.debugElement.query(By.css('#titulo')).nativeElement;

    // valida el texto
    expect(h1.textContent).toContain('Promedio');
  });

  // Prueba 6
  it('Verifica que al hacer click se calcule correctamente el promedio', () => {
    // busca los elementos
    const i1 = fixture.debugElement.query(By.css('#num1')).nativeElement;
    const i2 = fixture.debugElement.query(By.css('#num2')).nativeElement;
    const i3 = fixture.debugElement.query(By.css('#num3')).nativeElement;
    const btn = fixture.debugElement.query(By.css('#btnPromedio')).nativeElement;
    const res = fixture.debugElement.query(By.css('#resultado')).nativeElement;

    // escribe valores
    i1.value = 10;
    i1.dispatchEvent(new Event('input'));

    i2.value = 20;
    i2.dispatchEvent(new Event('input'));

    i3.value = 30;
    i3.dispatchEvent(new Event('input'));

    // hace click
    btn.click();
    fixture.detectChanges();

    // valida el resultado
    expect(res.textContent).toContain('20');
  });
});
