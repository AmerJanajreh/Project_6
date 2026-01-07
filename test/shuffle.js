
import { shuffle } from '../src/Shuffle.js';

describe('shuffle function', () => {
  test('should shuffle the indexes of an array', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffle(original);

    // تحقق أن العناصر نفسها موجودة
    expect(shuffled.sort()).toEqual(original.sort());

    // تحقق أن الترتيب غالبًا مختلف
    const isDifferentOrder = shuffled.some((val, idx) => val !== original[idx]);
    expect(isDifferentOrder).toBe(true);
  });
});
