
import {test} from '@playwright/test';

test('Organizer',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', { name: 'Login' }).click()




// Creating a Organization

    await page.getByRole('Link', { name: 'Organization' }).click()
    await page.locator('img[title="Create Organization..."]').click()
    
});

