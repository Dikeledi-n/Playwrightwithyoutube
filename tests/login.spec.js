const {test, expect} = require("@playwright/test")
const testdata= JSON.parse(JSON.stringify(require("../testlogin.json")))

test.use({viewport:{width:1500,height:1000}})

test.skip("Valid Login", async({page}) =>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(await page.viewportSize().height)
    console.log(await page.viewportSize().width)

    await page.getByPlaceholder("Username").type("Admin")

    await page.locator("input[name='password']").type("admin1234")

    await page.locator("//button[@type='submit']").click()

    await expect(page).toHaveURL(/dashboard/);

    await page.getByAltText("profile picture").click()

    await page.getByText("Logout").click()

    await expect(page).toHaveURL(/login/);

})

test("Login To Application", async ({page}) => {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("//input[@id='email']").fill(testdata.email)
    await page.locator("//input[@id='password']").fill(testdata.password)
    //await page.locator("//input[@id='name']").fill(testdata.name)
    //await page.locator("//input[@id='interests'[1]]").fill(testdata.interests)
    //await page.locator("//input[@id='gender']").fill(testdata.gender)
})