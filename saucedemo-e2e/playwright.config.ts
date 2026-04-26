import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: '.',
    timeout: 30_000,
    retries: 0,
    reporter: [
        ['list'],
        ['playwright-qase-reporter', {
        mode: 'testops',
        testops: {
            api: {
            token: process.env.QASE_TESTOPS_API_TOKEN,
            },
            project: 'SEE',
            run: {
            complete: true,
            },
        },
        }],
    ],
    use: {
        baseURL: 'https://www.saucedemo.com',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    projects: [
        {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'] },
        },
    ],
 });