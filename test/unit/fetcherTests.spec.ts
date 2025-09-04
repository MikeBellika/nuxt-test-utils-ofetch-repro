import { mountSuspended, registerEndpoint } from "@nuxt/test-utils/runtime";
import { it, expect, vi } from "vitest";
import app from "../../app/app.vue";

it("/test/ called without onRequest intercepted", async () => {
  const endpoint = vi.fn(() => "hello");
  registerEndpoint("/test/", () => endpoint());
  const component = await mountSuspended(app);
  component
    .find<HTMLButtonElement>('[data-testid="normal-fetcher"]')
    .element.click();
  expect(endpoint).toHaveBeenCalled();
  component.unmount();
});

it("/test/ called WITH onRequest intercepted", async () => {
  const endpoint = vi.fn(() => "hello");
  registerEndpoint("/test/", () => endpoint());
  const component = await mountSuspended(app);
  component
    .find<HTMLButtonElement>('[data-testid="custom-fetcher"]')
    .element.click();
  expect(endpoint).toHaveBeenCalled();
  component.unmount();
});
