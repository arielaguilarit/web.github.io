import { describe, expect, it } from "vitest";
import { interestActionFromTarget, resolveInterestEvent, validatedInterestEvent } from "./interest";

describe("catálogo cerrado de interés profesional", () => {
  it.each([
    [
      "avatar-github",
      "home",
      { name: "professional_link_click", params: { destination: "github", placement: "avatar" } },
    ],
    [
      "contact-linkedin",
      "home",
      {
        name: "professional_link_click",
        params: { destination: "linkedin", placement: "contact" },
      },
    ],
    [
      "avatar-email",
      "home",
      { name: "contact_click", params: { channel: "email", placement: "avatar" } },
    ],
    [
      "contact-email",
      "home",
      { name: "contact_click", params: { channel: "email", placement: "contact" } },
    ],
    [
      "conversation-email",
      "home",
      { name: "contact_click", params: { channel: "email", placement: "conversation" } },
    ],
    [
      "project-spa",
      "proyectos",
      { name: "content_select", params: { category: "project", content_id: "spa" } },
    ],
    [
      "article-del-ticket-a-produccion-con-ia",
      "articulos",
      {
        name: "content_select",
        params: { category: "article", content_id: "del-ticket-a-produccion-con-ia" },
      },
    ],
    [
      "case-spa",
      "arquitectura",
      { name: "content_select", params: { category: "case", content_id: "spa" } },
    ],
    [
      "demo-agentes",
      "ai_engineering",
      { name: "content_select", params: { category: "demo", content_id: "agentes" } },
    ],
  ])("resuelve %s a una sola semántica", (action, route, expected) => {
    expect(resolveInterestEvent(action, route)).toEqual(expected);
    expect(validatedInterestEvent(expected, route)).toEqual(expected);
  });

  it.each([
    null,
    undefined,
    1,
    {},
    "__proto__",
    "constructor",
    "mail@example.test",
    "project-unknown",
    "demo-snake",
    "privacy-email",
    "project-portfolio?secret=1",
  ])("rechaza marcador %j", (action) => {
    expect(resolveInterestEvent(action, "home")).toBeNull();
  });

  it("mide las dos CTA profesionales de Home", () => {
    expect(resolveInterestEvent("case-spa", "home")).toEqual({
      name: "content_select",
      params: { category: "case", content_id: "spa" },
    });
    expect(resolveInterestEvent("demo-agentes", "home")).toEqual({
      name: "content_select",
      params: { category: "demo", content_id: "agentes" },
    });
  });

  it("rechaza route mismatch y enums cruzados", () => {
    expect(resolveInterestEvent("avatar-linkedin", "playground")).toBeNull();
    expect(resolveInterestEvent("project-spa", "home")).toBeNull();
    expect(resolveInterestEvent("demo-agentes", "playground")).toBeNull();
    for (const event of [
      {
        name: "professional_link_click",
        params: { destination: "linkedin", placement: "conversation" },
      },
      { name: "contact_click", params: { channel: "github", placement: "contact" } },
      { name: "content_select", params: { category: "project", content_id: "agentes" } },
      { name: "content_select", params: { category: "article", content_id: "private" } },
      {
        name: "professional_link_click",
        params: { destination: "github", placement: "avatar", href: "private" },
      },
      {
        name: "contact_click",
        params: { channel: "email", placement: "avatar" },
        user_id: "private",
      },
      {
        name: "contact_click",
        params: { channel: "email", placement: "avatar", email: "private@example.test" },
      },
      { name: "generate_lead", params: { channel: "email", placement: "avatar" } },
      { name: "contact_click", params: ["email", "avatar"] },
    ])
      expect(validatedInterestEvent(event, "home")).toBeNull();
  });

  it("extrae sólo el marcador de un anchor, incluido SVG anidado", () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML =
      '<a data-analytics-action="avatar-github" href="https://github.com/private"><svg><path /></svg></a><a href="mailto:private@example.test">private</a><div data-analytics-action="avatar-email">not an anchor</div>';
    expect(interestActionFromTarget(wrapper.querySelector("path"))).toBe("avatar-github");
    expect(interestActionFromTarget(wrapper.querySelector("a[href^=mailto]"))).toBeNull();
    expect(
      interestActionFromTarget(wrapper.querySelector("div[data-analytics-action]")),
    ).toBeNull();
    expect(interestActionFromTarget(null)).toBeNull();
  });
});
