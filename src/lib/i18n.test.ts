import { describe, expect, it } from "vitest";
import {
  capitalize,
  fmt,
  localeFromSegment,
  localizePath,
  negotiateLocale,
  splitLocale,
} from "./i18n";

describe("negotiateLocale", () => {
  it.each([
    [null, "en"],
    ["", "en"],
    ["pt-BR,pt;q=0.9,en;q=0.8", "pt-BR"],
    ["pt-PT", "pt-BR"],
    ["pt", "pt-BR"],
    ["en-US,en;q=0.9,pt-BR;q=0.8", "en"],
    ["en;q=0.5,pt-BR;q=0.9", "pt-BR"],
    ["fr-FR,fr;q=0.9", "en"],
    ["fr-FR,pt-BR;q=0.7", "pt-BR"],
    ["*", "en"],
    ["pt-BR;q=0", "en"],
  ])("%s -> %s", (header, locale) => {
    expect(negotiateLocale(header)).toBe(locale);
  });
});

describe("localizePath", () => {
  it("leaves English paths unprefixed", () => {
    expect(localizePath("en", "/foods/chocolate")).toBe("/foods/chocolate");
    expect(localizePath("en", "/")).toBe("/");
  });

  it("prefixes other locales", () => {
    expect(localizePath("pt-BR", "/foods/chocolate")).toBe("/pt-br/foods/chocolate");
    expect(localizePath("pt-BR", "/")).toBe("/pt-br");
  });
});

describe("splitLocale", () => {
  it.each([
    ["/pt-br/foods", "pt-BR", "/foods"],
    ["/pt-br", "pt-BR", "/"],
    ["/PT-BR/foods", "pt-BR", "/foods"],
    ["/en/foods", "en", "/foods"],
    ["/foods", null, "/foods"],
    ["/", null, "/"],
    ["/pt-brx/foods", null, "/pt-brx/foods"],
  ])("%s", (pathname, locale, path) => {
    expect(splitLocale(pathname)).toEqual({ locale, path });
  });
});

describe("helpers", () => {
  it("maps URL segments to locales", () => {
    expect(localeFromSegment("pt-br")).toBe("pt-BR");
    expect(localeFromSegment("en")).toBe("en");
    expect(localeFromSegment("es")).toBeNull();
  });

  it("fills placeholders and leaves unknown ones alone", () => {
    expect(fmt("{a} and {b}", { a: 1, b: "two" })).toBe("1 and two");
    expect(fmt("{a} {missing}", { a: "x" })).toBe("x {missing}");
  });

  it("capitalizes the first letter only", () => {
    expect(capitalize("babosa é tóxica")).toBe("Babosa é tóxica");
  });
});
