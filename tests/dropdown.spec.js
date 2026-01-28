const {test, expect} = require('@playwright/test')

test("Select Values From Dropdown", async ({page}) =>{
    await page.goto("https://freelance-learn-automation.vercel.app/signup");
// give preference first to label, value then index

    await page.locator("#state").selectOption({label:"Goa"});

    await page.waitForTimeout(1000)

    await page.locator("#state").selectOption({value:"Bihar"})

    await page.waitForTimeout(3000)

    await page.locator("#state").selectOption({index:5})

    await page.waitForTimeout(3000);

    //text content returns the text
    // const value= await page.locator("#state").textContent()
    // console.log("All dropdown values "+value);

    // await expect(value.includes("Nagar")).toBeTruthy()


    //How to run a loop
    let state = await page.$("#state")

    let allElements = await state.$$("option")

    let ddStatus=false

    for (let i=0;i<allElements.length;i++)
    {
       let element = allElements[i] 

       let value = await element.textContent()

       if(value.includes("Rajasthan"))
       {
            ddStatus=true
            break
       }

       console.log("Value from dropdown using for loop "+value);

    }
    await expect(ddStatus).toBeTruthy()

    await page.locator("#hobbies").selectOption(['Playing','Swimming'])

    await page.waitForTimeout(3000)
})
