import { expect, fixture, html } from "@open-wc/testing";
import { AuroAvatar } from "../src/auro-avatar.js";
import "../src/registered";

describe("auro-avatar", () => {
  // `code` triggers a synchronous HEAD request to resource.alaskaair.net, which can
  // exceed the test timeout. Stub the status check so tests don't depend on the network.
  const originalUrlStatus = AuroAvatar.prototype.urlStatus;

  // The HTTP status the stubbed `urlStatus()` method returns. This is a plain variable,
  // not the method itself; assign it in a test to simulate a different server response.
  let urlStatus;

  beforeEach(() => {
    // Default to 200 so every airport image "exists" unless a test says otherwise.
    urlStatus = 200;

    // Replace the real network check with one that returns the `urlStatus` variable.
    AuroAvatar.prototype.urlStatus = () => urlStatus;
  });

  afterEach(() => {
    // Restore the real method so the stub doesn't leak outside this suite.
    AuroAvatar.prototype.urlStatus = originalUrlStatus;
  });

  it("auro-avatar is accessible", async () => {
    const el = await fixture(html`
    <auro-avatar code="psp"></auro-avatar>
    `);

    await expect(el).to.be.accessible();
  });

  it("auro-avatar is more accessible", async () => {
    const el = await fixture(html`
    <auro-avatar code="psp" type="md" ariaVisible alt="this is a stock image of Palm Springs"></auro-avatar>
    `);

    await expect(el).to.be.accessible();
  });

  it("auro-avatar custom element is defined", async () => {
    const el = await !!customElements.get("auro-avatar");

    await expect(el).to.be.true;
  });

  it("sets auro-avatar to any image", async () => {
    const el = await fixture(html`
      <auro-avatar img="https://bit.ly/365FNTh"></auro-avatar>
    `);

    const root = el.shadowRoot;
    const img = root.querySelector("img");

    await expect(img.src).to.equal("https://bit.ly/365FNTh");
  });

  it("sets auro-avatar alt text", async () => {
    const el = await fixture(html`
      <auro-avatar img="https://bit.ly/3jaGMoE" alt="this is an image"></auro-avatar>
    `);

    const root = el.shadowRoot;
    const img = root.querySelector("img");

    await expect(img.alt).to.equal("this is an image");
  });

  it("sets auro-avatar with airport code image", async () => {
    const el = await fixture(html`
      <auro-avatar type="sm" code="mke"></auro-avatar>
    `);

    const root = el.shadowRoot;
    const img = root.querySelector("img");

    await expect(img.src).to.equal(
      "https://resource.alaskaair.net/-/media/Images/common-assets/destinations/180x180/mke",
    );
  });

  it("sets auro-avatar with default fallback when using invalid airport code", async () => {
    // Simulate the server reporting the airport image as missing, so the component
    // falls back to the generic partner image.
    urlStatus = 404;

    const el = await fixture(html`
      <auro-avatar code="invalid"></auro-avatar>
    `);

    const root = el.shadowRoot;
    const img = root.querySelector("img");

    // Wait for the component to finish rendering
    await el.updateComplete;

    await expect(img.src).to.equal(
      "https://resource.alaskaair.net/-/media/Images/common-assets/destinations/800x800/partner",
    );
  });

  it("ignores the removed tail attribute and shows the image", async () => {
    const el = await fixture(html`
      <auro-avatar type="md" tail="JL"></auro-avatar>
    `);

    const root = el.shadowRoot;

    await expect(root.querySelector("[auro-icon]")).to.be.null;
    await expect(root.querySelector('slot[name="display"]')).to.be.null;
    await expect(root.querySelector("img")).to.exist;
  });

  it('sets auro-avatar to aria-hidden="false"', async () => {
    const el = await fixture(html`
      <auro-avatar img="https://bit.ly/3jaGMoE" ariaVisible></auro-avatar>
    `);

    const root = el.shadowRoot;
    const img = root.querySelector("img");

    await expect(img.ariaHidden).to.equal("false");
  });
});
