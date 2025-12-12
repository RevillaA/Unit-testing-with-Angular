import { Component, signal, OnInit } from '@angular/core';
import { Calculator } from './calculator';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit{
  protected readonly title = signal('Hello, laboratorio-pruebas');

  num1: number = 0;
  num2: number = 0;
  num3: number = 0;
  resultado: number = 0;

  calcularPromedio(): number {
    this.resultado = (this.num1 + this.num2 + this.num3) / 3;
    return this.resultado;
  }

  ngOnInit(): void {
    let calculator = new Calculator();
    let result = calculator.multiply(4,3);
    console.log(result === 12);
    console.log(result !== 16);

    let result2 = calculator.divide(15,5);
    console.log(result2 === 3);
    console.log(result2 !== 4);

    let result3 = calculator.divide(60, 0);
    console.log(result3 === null);
  }
}
