const {test, expect} = require("@playwright/test")

test("Verify file upload", async ({page}) => {
   
    await page.goto("https://the-internet.herokuapp.com/upload")

    //set input files playwright on google
    await page.locator("#file-upload").setInputFiles("./uploads/294678_html5_icon.png");

    await page.locator("#file-submit").click()

    expect(await page.locator('//h3')).toHaveText("File Uploaded!")

})