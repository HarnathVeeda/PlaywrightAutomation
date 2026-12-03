// features/steps/hooks.ts
import { Before, After, Status } from '@cucumber/cucumber';
import { CustomWorld } from './world';

Before(async function (this: CustomWorld) {
  await this.init();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const shot = await this.page.screenshot();
    this.attach(shot, 'image/png');
  }
  await this.dispose();
});