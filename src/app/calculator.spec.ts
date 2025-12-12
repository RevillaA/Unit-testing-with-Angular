import { Calculator } from './calculator';

let calculator: any; //va a ser un objeto

//Arrange
beforeEach(() => {
  calculator = new Calculator();
});

describe('Calculator', () => {
  describe('test for multiply method', () => {
    it('should return twelve', () => {
      //Arrange (inicializacion)
      // let calculator = new Calculator();      SE CREA CON EL Before EACH

      let number1 = 4; 
      let number2 = 3;
      let expected = 12;

      // Act (ejecucion)
      let result = calculator.multiply(number1, number2);

      // Assert (verificacion) (se usa la funcion expect)
      // matchers de jasmine 
      expect(result).toEqual(expected);
    });      
  });
  describe('test for divide method', () => {
    it('divide for a number', () => {
      //arrange 
      // let calculator = new Calculator();

      //act y assert en una sola linea de forma directa
      expect(calculator.divide(6,2)).toEqual(3);
      expect(calculator.divide(15,2)).toEqual(7.5);
    });
    it ('divide for zero', () => {
      //arrange
      // let calculator = new Calculator();

      //act y assert
      expect(calculator.divide(6,0)).toBeNull();
      expect(calculator.divide(235,0)).toBeNull();
      expect(calculator.divide(23674,0)).toBeNull();
    });
  });
  describe('TEST MATCHERS ', () => {
    it('test of matchers', () => {
      // Arrange 
      let name = 'Antonio';
      let name2;

      expect(name).toBeDefined();   //Si esta definido 
      expect(name2).toBeUndefined();  //si no esta definido

      expect(1 + 1 === 2).toBeTruthy(); //si es verdadero a nivel de logica 
      expect(1 + 1 === 3).toBeFalsy(); //si es falso a nivel de logica 

      expect(4).toBeLessThan(19); //que sea menor que
      expect(50).toBeGreaterThan(25); //que sea mayor que

      expect('Evalua cadenas de texto').toMatch(/aden/); //verifica si la subcadena esta dentro de la cadena

      expect(['chair','table','desk']).toContain('desk'); // Verifica que contenga el elemento 
    });
  });
});
