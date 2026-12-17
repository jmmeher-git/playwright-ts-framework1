import { test } from '@playwright/test';
test('lists of fruits', () => {
const fruits: string[] = ["apple", "guava", "banana"];
    for (let i = 0; i < fruits.length; i++){
        console.log(fruits[i]);
    }

    for (const fruit of fruits){
        console.log(fruit);
    }
});