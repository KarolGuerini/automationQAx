import { test, expect } from '@playwright/test'

test('deve poder cadastrar uma nova tarefa', async ({ page }) => {

    await page.goto('http://localhost:8080')

    const inputTaskName = page.locator('#newTask')
    await inputTaskName.fill('Ler um livro de TypeScript')
    await inputTaskName.press('Enter')
    // await page.click('//button[contains(text(), "Create")]')

})