const {test, expect}= require('@playwright/test')


test('My First Test', async ({page}) => {
    expect(12).toBe(12)
})

test('My Second Test', async ({page}) => {
    expect(100).toBe(100)
})

test('My Third Test', async ({page}) => {
    expect(2.0).toBe(2.0)
})

test('My Fourth Test', async ({page}) => {
    expect("Dikeledi Ntjobs").toContain("Dikeledi")
    expect(true).toBeTruthy()
})