import { describe, expect, it } from "vitest";
import { nextView, viewLabel } from "./project-view-toggle";

describe("project view toggle", () => {
  it("switches between list and tiles", () => {
    expect(nextView("list")).toBe("tiles");
    expect(nextView("tiles")).toBe("list");
  });

  it("labels both views", () => {
    expect(viewLabel("list")).toBe("List");
    expect(viewLabel("tiles")).toBe("Tiles");
  });
});
