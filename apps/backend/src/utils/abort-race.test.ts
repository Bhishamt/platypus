import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  raceAbort,
  withDeadline,
  DeadlineExceededError,
  CallerAbortedError,
} from "./abort-race.ts";

describe("raceAbort", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves when work completes before abort", async () => {
    const controller = new AbortController();
    const work = vi.fn().mockResolvedValue("success");

    const result = await raceAbort(controller.signal, work);

    expect(result).toBe("success");
    expect(work).toHaveBeenCalledWith(controller.signal);
  });

  it("rejects when signal is already aborted", async () => {
    const controller = new AbortController();
    controller.abort("test reason");

    await expect(raceAbort(controller.signal, vi.fn())).rejects.toThrow(
      "aborted",
    );
  });

  it("rejects when signal aborts during work", async () => {
    const controller = new AbortController();
    const work = vi.fn(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve("success"), 100);
        }),
    );

    const promise = raceAbort(controller.signal, work);
    controller.abort("test reason");

    await expect(promise).rejects.toThrow("aborted");
  });

  it("passes signal to work function", async () => {
    const controller = new AbortController();
    const work = vi.fn().mockResolvedValue("success");

    await raceAbort(controller.signal, work);

    expect(work).toHaveBeenCalledWith(controller.signal);
  });

  it("works with synchronous work", async () => {
    const controller = new AbortController();
    const work = vi.fn().mockReturnValue("sync success");

    const result = await raceAbort(controller.signal, work);

    expect(result).toBe("sync success");
  });
});

describe("withDeadline", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves when work completes within deadline", async () => {
    const work = vi.fn().mockResolvedValue("success");

    const result = await withDeadline(work, 1000);

    expect(result).toBe("success");
  });

  it("rejects with DeadlineExceededError when deadline expires", async () => {
    const work = vi.fn(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve("success"), 100);
        }),
    );

    const promise = withDeadline(work, 50);
    vi.advanceTimersByTime(100);

    await expect(promise).rejects.toThrow(DeadlineExceededError);
    await expect(promise).rejects.toThrow("timed out after 50ms");
  });

  it("rejects with CallerAbortedError when caller aborts first", async () => {
    const caller = new AbortController();
    const work = vi.fn(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve("success"), 100);
        }),
    );

    const promise = withDeadline(work, 1000, caller.signal);
    caller.abort("cancelled");

    await expect(promise).rejects.toThrow(CallerAbortedError);
    await expect(promise).rejects.toThrow("turn cancelled");
  });

  it("reports deadline when both deadline and caller abort at same time", async () => {
    const caller = new AbortController();
    const work = vi.fn(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve("success"), 100);
        }),
    );

    const promise = withDeadline(work, 50, caller.signal);
    vi.advanceTimersByTime(50);
    caller.abort("cancelled");

    await expect(promise).rejects.toThrow(DeadlineExceededError);
  });

  it("passes signal to work function", async () => {
    const work = vi.fn().mockResolvedValue("success");

    await withDeadline(work, 1000);

    expect(work).toHaveBeenCalled();
    const signalPassed = work.mock.calls[0][0];
    expect(signalPassed).toBeInstanceOf(AbortSignal);
  });

  it("clears timer on success", async () => {
    const work = vi.fn().mockResolvedValue("success");

    await withDeadline(work, 1000);

    // If timer wasn't cleared, it would fire and cause issues
    vi.advanceTimersByTime(2000);
    // Should not throw
  });
});