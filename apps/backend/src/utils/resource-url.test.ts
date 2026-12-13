import { describe, it, expect } from "vitest";
import {
  buildResourceUrl,
  buildChatUrl,
  buildBoardUrl,
  buildCardUrl,
} from "./resource-url.ts";

describe("buildResourceUrl", () => {
  it("should build a correct resource URL", () => {
    expect(
      buildResourceUrl("http://localhost:3000", "org-1", "ws-1", "chat/c1"),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/chat/c1");
  });

  it("should strip trailing slashes from frontendUrl", () => {
    expect(
      buildResourceUrl("http://localhost:3000///", "org-1", "ws-1", "boards"),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/boards");
  });

  it("should handle resource paths with nested segments", () => {
    expect(
      buildResourceUrl(
        "http://localhost:3000",
        "org-1",
        "ws-1",
        "boards/b1/cards/c1",
      ),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/boards/b1/cards/c1");
  });
});

describe("buildChatUrl", () => {
  it("should build a correct chat URL", () => {
    expect(
      buildChatUrl("http://localhost:3000", "org-1", "ws-1", "chat-123"),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/chat/chat-123");
  });

  it("should strip trailing slashes from frontendUrl", () => {
    expect(
      buildChatUrl("http://localhost:3000///", "org-1", "ws-1", "chat-123"),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/chat/chat-123");
  });
});

describe("buildBoardUrl", () => {
  it("should build a correct board URL", () => {
    expect(
      buildBoardUrl("http://localhost:3000", "org-1", "ws-1", "board-123"),
    ).toBe("http://localhost:3000/org-1/workspace/ws-1/boards/board-123");
  });
});

describe("buildCardUrl", () => {
  it("should build a correct card URL", () => {
    expect(
      buildCardUrl(
        "http://localhost:3000",
        "org-1",
        "ws-1",
        "board-123",
        "card-456",
      ),
    ).toBe(
      "http://localhost:3000/org-1/workspace/ws-1/boards/board-123/cards/card-456",
    );
  });

  it("should strip trailing slashes from frontendUrl", () => {
    expect(
      buildCardUrl(
        "http://localhost:3000///",
        "org-1",
        "ws-1",
        "board-123",
        "card-456",
      ),
    ).toBe(
      "http://localhost:3000/org-1/workspace/ws-1/boards/board-123/cards/card-456",
    );
  });
});
