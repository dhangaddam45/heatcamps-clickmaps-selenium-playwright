import 'chromedriver';
import { Builder, By, until } from 'selenium-webdriver';

const BASE_URL = 'https://app.vwo.com/login';

(async function run() {
  const driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get(BASE_URL);

    const email = await driver.findElement(By.css('input[placeholder="Enter email ID"]'));
    const password = await driver.findElement(By.css('input[placeholder="Enter password"]'));

    await email.sendKeys('user@example.com');
    await password.sendKeys('Password123');

    const signInButton = await driver.findElement(By.xpath("//button[contains(normalize-space(.), 'Sign in') or contains(., 'Sign in')]") );
    await signInButton.click();

    // Wait a short while for any post-click effect (adjust selector as needed)
    await driver.sleep(2000);
  } catch (err) {
    console.error(err);
  } finally {
    await driver.quit();
  }
})();
