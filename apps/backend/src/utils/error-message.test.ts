import { describe, it, expect } from "vitest";
import { errorMessage } from "./error-message.ts";

describe("errorMessage", () => {
  it("returns the message from an Error instance", () => {
    const error = new Error("something went wrong");
    expect(errorMessage(error)).toBe("something went wrong");
  });

  it("returns the string representation of a non-Error value", () => {
    expect(errorMessage("plain string")).toBe("plain string");
    expect(errorMessage(42)).toBe("42");
    expect(errorMessage(null)).toBe("null");
    expect(errorMessage(undefined)).toBe("undefined");
    expect(errorMessage({ foo: "bar" })).toBe("[object Object]");
  });

  it("works with TypeError and other built-in errors", () => {
    const typeError = new TypeError("not a function");
    expect(errorMessage(typeError)).toBe("not a function");
  });

  it("works with custom error classes", () => {
    class CustomError extends Error {
      constructor(message: string, public readonly code: string) {
        super(message);
        this.name = "CustomError";
      }
    }

    const customError = new CustomError("custom failure", "ERR_CUSTOM");
    expect(errorMessage(customError)).toBe("custom failure");
  });

  it("handles empty string error message", () => {
    const error = new Error("");
    expect(errorMessage(error)).toBe("");
  });

  it("handles Error with only stack, no message", () => {
    const error = new Error();
    // Some environments may have empty message
    expect(errorMessage(error)).toBe(error.message);
  });
});