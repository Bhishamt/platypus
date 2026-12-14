import { describe, it, expect } from "vitest";
import { isRecord } from "./is-record.ts";

describe("isRecord", () => {
  it("returns true for plain objects", () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord({ foo: "bar" })).toBe(true);
    expect(isRecord({ a: 1, b: 2, c: 3 })).toBe(true);
  });

  it("returns false for null", () => {
    expect(isRecord(null)).toBe(false);
  });

  it("returns false for arrays", () => {
    expect(isRecord([])).toBe(false);
    expect(isRecord([1, 2, 3])).toBe(false);
    expect(isRecord(["a", "b"])).toBe(false);
  });

  it("returns false for primitives", () => {
    expect(isRecord("string")).toBe(false);
    expect(isRecord(42)).toBe(false);
    expect(isRecord(true)).toBe(false);
    expect(isRecord(false)).toBe(false);
    expect(isRecord(undefined)).toBe(false);
    expect(isRecord(Symbol("sym"))).toBe(false);
    expect(isRecord(BigInt(123))).toBe(false);
  });

  it("returns false for functions", () => {
    expect(isRecord(() => {})).toBe(false);
    expect(isRecord(function () {})).toBe(false);
    expect(isRecord(class {})).toBe(false);
  });

  it("returns true for built-in objects (they are plain objects at runtime)", () => {
    // isRecord checks: typeof === 'object' && !== null && !Array.isArray()
    // This returns true for Date, RegExp, Error, Map, Set, etc.
    expect(isRecord(new Date())).toBe(true);
    expect(isRecord(new RegExp("x"))).toBe(true);
    expect(isRecord(new Error())).toBe(true);
    expect(isRecord(new Map())).toBe(true);
    expect(isRecord(new Set())).toBe(true);
    expect(isRecord(new WeakMap())).toBe(true);
    expect(isRecord(new WeakSet())).toBe(true);
  });

  it("returns true for Object.create(null)", () => {
    const obj = Object.create(null);
    obj.foo = "bar";
    expect(isRecord(obj)).toBe(true);
  });

  it("narrows type correctly in conditional", () => {
    const value: unknown = { hello: "world" };

    if (isRecord(value)) {
      // TypeScript should narrow to Record<string, unknown>
      expect(typeof value.hello).toBe("string");
    }
  });
});