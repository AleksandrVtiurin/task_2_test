import sortHeroes from '../src/sortHeroes.js';

describe('sortHeroes function', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];
    
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    
    // Проверяем, что toEqual работает
    expect(sortHeroes(heroes)).toEqual(expected);
    
    // Демонстрируем, что toBe не работает
    const sorted = sortHeroes(heroes);
    expect(sorted).not.toBe(expected); // Это разные объекты в памяти
    expect(sorted).toEqual(expected); // Но они структурно равны
  });
  
  test('should handle array with equal health values', () => {
    const heroes = [
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
      { name: 'герой3', health: 50 },
    ];
    
    const sorted = sortHeroes(heroes);
    expect(sorted).toHaveLength(3);
    // Порядок может меняться при равных значениях, но все должны быть на месте
    expect(sorted[0].health).toBe(50);
    expect(sorted[1].health).toBe(50);
    expect(sorted[2].health).toBe(50);
  });
  
  test('should handle already sorted array', () => {
    const heroes = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    
    const result = sortHeroes(heroes);
    expect(result).toEqual(heroes); // Массив уже отсортирован
    expect(result).not.toBe(heroes); // Но это копия, а не тот же массив
  });
  
  test('should return empty array for empty input', () => {
    expect(sortHeroes([])).toEqual([]);
  });
  
  test('should not mutate original array', () => {
    const original = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ];
    
    const originalCopy = [...original];
    const sorted = sortHeroes(original);
    
    // Проверяем, что исходный массив не изменился
    expect(original).toEqual(originalCopy);
    
    // Проверяем, что отсортированный массив - это новая ссылка
    expect(sorted).not.toBe(original);
  });
  
  test('should throw error for non-array input', () => {
    expect(() => sortHeroes(null)).toThrow('Input must be an array');
    expect(() => sortHeroes(undefined)).toThrow('Input must be an array');
    expect(() => sortHeroes('string')).toThrow('Input must be an array');
    expect(() => sortHeroes(123)).toThrow('Input must be an array');
    expect(() => sortHeroes({})).toThrow('Input must be an array');
  });
  
  test('should throw error for invalid hero objects', () => {
    expect(() => sortHeroes([null])).toThrow('Element at index 0 is not an object');
    expect(() => sortHeroes([undefined])).toThrow('Element at index 0 is not an object');
    expect(() => sortHeroes([{ name: 123, health: 100 }])).toThrow('Hero at index 0 must have a string name');
    expect(() => sortHeroes([{ name: 'герой', health: '100' }])).toThrow('Hero at index 0 must have a numeric health');
    expect(() => sortHeroes([{ name: 'герой' }])).toThrow('Hero at index 0 must have a numeric health');
  });
  
  test('should handle single hero', () => {
    const heroes = [{ name: 'одиночка', health: 75 }];
    expect(sortHeroes(heroes)).toEqual([{ name: 'одиночка', health: 75 }]);
  });
  
  test('should sort negative health values', () => {
    const heroes = [
      { name: 'здоровый', health: 100 },
      { name: 'раненый', health: -10 },
      { name: 'умерший', health: -50 },
    ];
    
    const expected = [
      { name: 'здоровый', health: 100 },
      { name: 'раненый', health: -10 },
      { name: 'умерший', health: -50 },
    ];
    
    expect(sortHeroes(heroes)).toEqual(expected);
  });
});
