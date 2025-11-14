describe('Sample WebdriverIO Test', () => {
    it('should fail intentionally', async () => {
        await browser.url('https://webdriver.io')

        const title = await browser.getTitle()
        console.log('Page title:', title)

        // This assertion will fail intentionally
        expect(title).toBe('This will definitely fail. Expect no retry')
    })
})
