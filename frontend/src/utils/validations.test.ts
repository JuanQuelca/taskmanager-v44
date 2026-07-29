import { describe, expect, it } from 'vitest';

import {
  countPendingTasks,
  isValidEmail,
  isValidTaskTitle,
} from './validations';

describe('isValidEmail', () => {
  it('acepta un correo con formato válido', () => {
    // Arrange
    const email = 'juan@ejemplo.com';

    // Act
    const result = isValidEmail(email);

    // Assert
    expect(result).toBe(true);
  });

  it('rechaza un correo sin arroba', () => {
    const email = 'juan-ejemplo.com';

    const result = isValidEmail(email);

    expect(result).toBe(false);
  });
});

describe('countPendingTasks', () => {
  it('cuenta solamente las tareas no completadas', () => {
    const tasks = [
      { completed: true },
      { completed: false },
      { completed: false },
    ];

    const result = countPendingTasks(tasks);

    expect(result).toBe(2);
  });

  it('devuelve cero cuando la lista está vacía', () => {
    const result = countPendingTasks([]);

    expect(result).toBe(0);
  });
});

describe('isValidTaskTitle', () => {
  it('acepta un título con contenido', () => {
    const result = isValidTaskTitle('Preparar informe');

    expect(result).toBe(true);
  });

  it('rechaza un título vacío', () => {
    const result = isValidTaskTitle('');

    expect(result).toBe(false);
  });

  it('rechaza un título compuesto solamente por espacios', () => {
    const result = isValidTaskTitle('   ');

    expect(result).toBe(false);
  });
});