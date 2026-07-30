
import {test} from '@playwright/test';

test('Leads',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', { name: 'Login' }).click()

})

// ! Creating a Lead 

    await page.getByRole('link', { name: 'Leads' }).click()
    await page.getByRole('button', { name: 'Create Lead' }).click()
    await page.locator('//select[@name="salutationtype"]').selectOption('Mr.')
    await page.locator('//input[@name="firstname"]').fill("Durai")
    await page.locator('//input[@name="Lastname"]').fill("Kummaran")
    let lastname = await page.locator('//input[@name="Lastname"]').inputValue()
    await page.locator('//input[@name="company"]').fill("Qspiders")
    await page.locator('//input[@title="Save [Alt+S]"]').click()

// Validation

    let valid = await page.locator('//span[@id="dtlview_Last Name"]').textContent()
    if (lastname === valid) {
    console.log("Lead Created Successfully");
} else {
    console.log("Lead Creation Failed");
}








