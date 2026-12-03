import {test} from '@playwright/test';

test.beforeEach('Hello', async ({}) => {
console.log("Hello before each test");
})

test('Where is my test?', async ({ }) => {
console.log("this is my test");
})

test('Another test', async ({ }) => {
console.log("this is another test");
})

test.afterEach('Goodbye', async ({}) => {
console.log("Goodbye after each test");
})
