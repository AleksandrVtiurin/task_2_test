/**
 * Сортирует героев по уровню здоровья в порядке убывания
 * @param {Array} heroes - Массив героев с полями name и health
 * @returns {Array} Отсортированный массив героев
 */
export default function sortHeroes(heroes) {
  // Проверка на массив
  if (!Array.isArray(heroes)) {
    throw new Error('Input must be an array');
  }
  
  // Проверка на пустой массив
  if (heroes.length === 0) {
    return [];
  }
  
  // Проверка структуры объектов
  heroes.forEach((hero, index) => {
    if (!hero || typeof hero !== 'object') {
      throw new Error(`Element at index ${index} is not an object`);
    }
    if (typeof hero.name !== 'string') {
      throw new Error(`Hero at index ${index} must have a string name`);
    }
    if (typeof hero.health !== 'number') {
      throw new Error(`Hero at index ${index} must have a numeric health`);
    }
  });
  
  // Создаем копию массива и сортируем
  return [...heroes].sort((a, b) => b.health - a.health);
}
