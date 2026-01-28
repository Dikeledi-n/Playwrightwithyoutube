const {test, expect} = require("@playwright/test")

test("Keyboard Events In Playwright", async ({page}) => {
//playwright keyboard on google
    await page.goto("https://www.google.com/")

    //await page.locator("textarea[name='q']").type("Dikeledi Ntjobs")
    await page.locator("textarea[name='q']").focus()

    await page.keyboard.type("Dikeledi Ntjobs!")

    await page.keyboard.press("ArrowLeft")

    await page.keyboard.down("Shift")

    for(let i=0;i<6;i++)
    {
        await page.keyboard.press("ArrowLeft")
    }

    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")

//  Multiple keys
    //await page.keyboard.press("Meta+A")

    //backspace
    //await page.keyboard.press("Backspace")

    //await page.keyboard.press("Enter")
})