const {test, expect}= require("@playwright/test")

test("Valid Login", async ({page}) =>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.getByPlaceholder("Enter Email").fill("dikeledintjobokwane@gmail.com")

    await page.getByPlaceholder("Enter Password").fill("ayobaness96")

    await page.getByRole("button",{name:"Sign in"}).click()

    //more mouse hover
    //await page.locator("//span[text()='Manage']").hover()
    //await page.locator("//a[normalize-space()='Manage Courses']").click()
})