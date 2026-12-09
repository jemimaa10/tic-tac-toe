import { describe, expect, it } from "vitest";
import { checkDraw, checkWinner } from "./gameLogic";
import { toBoard } from "./testHelpers";

describe("checkWinner", () => {
  it("returns null for an empty board", () => {
    expect(checkWinner(toBoard("---------"))).toBeNull();
  });

  it.each([
    ["top row", "XXX" + "OO-" + "---"],
    ["middle row", "OO-" + "XXX" + "---"],
    ["bottom row", "OO-" + "---" + "XXX"],
    ["left column", "XO-" + "XO-" + "X--"],
    ["middle column", "OX-" + "OX-" + "-X-"],
    ["right column", "O-X" + "O-X" + "--X"],
    ["main diagonal", "XO-" + "OX-" + "--X"],
    ["anti diagonal", "OOX" + "-X-" + "X--"],
  ])("detects X winning on the %s", (_, layout) => {
    expect(checkWinner(toBoard(layout))).toBe("X");
  });

  it("detects O as the winner", () => {
    expect(checkWinner(toBoard("OOO" + "XX-" + "X--"))).toBe("O");
  });

  it("returns null when three in a row are not the same player", () => {
    expect(checkWinner(toBoard("XOX" + "---" + "---"))).toBeNull();
  });

  it("returns null for a full board with no winner", () => {
    expect(checkWinner(toBoard("XOX" + "XOO" + "OXX"))).toBeNull();
  });

  it("finds the winner on a full board", () => {
    expect(checkWinner(toBoard("XXX" + "OOX" + "XOO"))).toBe("X");
  });
});

describe("checkDraw", () => {
  it("returns false for an empty board", () => {
    expect(checkDraw(toBoard("---------"))).toBe(false);
  });

  it("returns false while squares are still empty", () => {
    expect(checkDraw(toBoard("XOX" + "XOO" + "OX-"))).toBe(false);
  });

  it("returns true when every square is filled", () => {
    expect(checkDraw(toBoard("XOX" + "XOO" + "OXX"))).toBe(true);
  });
});
