const { add, isEven, factorial, findMax, wordCount } = require('./utils');

// ============================================================
// CASOS EXITOSOS (Happy Path) - 10 pruebas
// ============================================================

// add()
test('[EXITOSO] add: suma de 2 + 3 debe ser 5', () => {
  // Arrange
  const a = 2, b = 3;
  // Act
  const resultado = add(a, b);
  // Assert
  expect(resultado).toBe(5);
});

test('[EXITOSO] add: suma de números negativos -4 + -6 debe ser -10', () => {
  // Arrange
  const a = -4, b = -6;
  // Act
  const resultado = add(a, b);
  // Assert
  expect(resultado).toBe(-10);
});

// isEven()
test('[EXITOSO] isEven: 4 es un número par', () => {
  // Arrange
  const num = 4;
  // Act
  const resultado = isEven(num);
  // Assert
  expect(resultado).toBe(true);
});

test('[EXITOSO] isEven: 7 no es un número par', () => {
  // Arrange
  const num = 7;
  // Act
  const resultado = isEven(num);
  // Assert
  expect(resultado).toBe(false);
});

// factorial()
test('[EXITOSO] factorial: factorial de 5 debe ser 120', () => {
  // Arrange
  const n = 5;
  // Act
  const resultado = factorial(n);
  // Assert
  expect(resultado).toBe(120);
});

test('[EXITOSO] factorial: factorial de 3 debe ser 6', () => {
  // Arrange
  const n = 3;
  // Act
  const resultado = factorial(n);
  // Assert
  expect(resultado).toBe(6);
});

// findMax()
test('[EXITOSO] findMax: mayor de [1, 5, 3, 9, 2] debe ser 9', () => {
  // Arrange
  const numeros = [1, 5, 3, 9, 2];
  // Act
  const resultado = findMax(numeros);
  // Assert
  expect(resultado).toBe(9);
});

test('[EXITOSO] findMax: mayor de array con un solo elemento [42] debe ser 42', () => {
  // Arrange
  const numeros = [42];
  // Act
  const resultado = findMax(numeros);
  // Assert
  expect(resultado).toBe(42);
});

// wordCount()
test('[EXITOSO] wordCount: "hola mundo" tiene 2 palabras', () => {
  // Arrange
  const texto = "hola mundo";
  // Act
  const resultado = wordCount(texto);
  // Assert
  expect(resultado).toBe(2);
});

test('[EXITOSO] wordCount: "uno dos tres cuatro" tiene 4 palabras', () => {
  // Arrange
  const texto = "uno dos tres cuatro";
  // Act
  const resultado = wordCount(texto);
  // Assert
  expect(resultado).toBe(4);
});

// ============================================================
// CASOS FALLIDOS (Negative Testing) - 5 pruebas
// ============================================================

test('[FALLIDO] factorial: factorial de número negativo debe retornar undefined', () => {
  // Arrange
  const n = -1;
  // Act
  const resultado = factorial(n);
  // Assert
  expect(resultado).toBeUndefined();
});

test('[FALLIDO] findMax: array vacío debe retornar undefined', () => {
  // Arrange
  const numeros = [];
  // Act
  const resultado = findMax(numeros);
  // Assert
  expect(resultado).toBeUndefined();
});

test('[FALLIDO] findMax: entrada que no es array debe retornar undefined', () => {
  // Arrange
  const entrada = "no soy un array";
  // Act
  const resultado = findMax(entrada);
  // Assert
  expect(resultado).toBeUndefined();
});

test('[FALLIDO] wordCount: entrada que no es string debe retornar 0', () => {
  // Arrange
  const entrada = 12345;
  // Act
  const resultado = wordCount(entrada);
  // Assert
  expect(resultado).toBe(0);
});

test('[FALLIDO] wordCount: entrada null debe retornar 0', () => {
  // Arrange
  const entrada = null;
  // Act
  const resultado = wordCount(entrada);
  // Assert
  expect(resultado).toBe(0);
});

// ============================================================
// CASOS LÍMITE (Boundary Testing) - 5 pruebas
// ============================================================

test('[LÍMITE] add: suma con 0 debe retornar el mismo número (0 + 5 = 5)', () => {
  // Arrange
  const a = 0, b = 5;
  // Act
  const resultado = add(a, b);
  // Assert
  expect(resultado).toBe(5);
});

test('[LÍMITE] isEven: el 0 debe ser considerado par', () => {
  // Arrange
  const num = 0;
  // Act
  const resultado = isEven(num);
  // Assert
  expect(resultado).toBe(true);
});

test('[LÍMITE] factorial: factorial de 0 debe ser 1', () => {
  // Arrange
  const n = 0;
  // Act
  const resultado = factorial(n);
  // Assert
  expect(resultado).toBe(1);
});

test('[LÍMITE] wordCount: string con solo espacios debe retornar 1 (split behavior)', () => {
  // Arrange
  const texto = "   ";
  // Act
  const resultado = wordCount(texto);
  // Assert
  // trim() convierte "   " en "" y split(/\s+/) de "" retorna [""] con length 1
  expect(resultado).toBe(1);
});

test('[LÍMITE] findMax: array con números negativos [-5, -1, -10] debe retornar -1', () => {
  // Arrange
  const numeros = [-5, -1, -10];
  // Act
  const resultado = findMax(numeros);
  // Assert
  expect(resultado).toBe(-1);
});
