import * as fs from 'node:fs';

const input = fs.readFileSync('./src/day-1/input.txt', 'utf-8');

let currentNum = 50;
let countZeros = 0;

input.split('\n').forEach((item: string) => {
  const dir = item.slice(0, 1);
  const number = parseInt(item.slice(1), 10);

  currentNum += dir === 'R' ? number : dir === 'L' ? -number : 0;

  if (currentNum % 100 === 0) {
    countZeros += 1;
  }
});

console.log(`Number of times hit zero:`, countZeros);
