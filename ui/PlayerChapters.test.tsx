import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PlayerChapterList } from "./src/player/PlayerChapterList";

describe("PlayerChapterList", () => {
  it("clicking a chapter calls the seek handler with start_ms", async () => {
    const user = userEvent.setup();
    const onChapterClick = vi.fn();

    render(
      <PlayerChapterList
        chapters={[
          { start_ms: 0, title: "Opening" },
          { start_ms: 125_500, title: "Main topic" },
        ]}
        onChapterClick={onChapterClick}
      />
    );

    await user.click(screen.getByRole("button", { name: /Main topic/i }));

    expect(onChapterClick).toHaveBeenCalledWith(125_500);
  });

  it("shows clock times for chapter starts, including zero and times past one hour", () => {
    render(
      <PlayerChapterList
        chapters={[
          { start_ms: 0, title: "Opening" },
          { start_ms: 125_500, title: "Main topic" },
          { start_ms: 3_661_000, title: "Wrap up" },
        ]}
        onChapterClick={() => {}}
      />
    );

    expect(screen.getByRole("button", { name: /Opening/i })).toHaveTextContent(
      "0:00"
    );
    expect(
      screen.getByRole("button", { name: /Main topic/i })
    ).toHaveTextContent("2:05");
    expect(screen.getByRole("button", { name: /Wrap up/i })).toHaveTextContent(
      "1:01:01"
    );
    expect(screen.queryByText("—")).not.toBeInTheDocument();
    expect(screen.queryByText("1h 1m")).not.toBeInTheDocument();
  });
});
