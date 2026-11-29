import { describe, expect, it } from "vitest";

import { formatDurationMs, formatTimestampMs } from "./src/library/format";

describe("formatTimestampMs", () => {
  it("formats the start of a lesson as 0:00", () => {
    expect(formatTimestampMs(0)).toBe("0:00");
  });

  it("floors a sub-second position to 0:00", () => {
    expect(formatTimestampMs(500)).toBe("0:00");
  });

  it("formats minutes and seconds", () => {
    expect(formatTimestampMs(83_000)).toBe("1:23");
    expect(formatTimestampMs(125_500)).toBe("2:05");
  });

  it("keeps seconds once the clock passes one hour", () => {
    expect(formatTimestampMs(3_600_000)).toBe("1:00:00");
    expect(formatTimestampMs(3_661_000)).toBe("1:01:01");
  });
});

describe("formatDurationMs", () => {
  it("uses an em dash for an unknown or empty duration", () => {
    expect(formatDurationMs(null)).toBe("—");
    expect(formatDurationMs(0)).toBe("—");
  });

  it("formats short lesson lengths as minutes and seconds", () => {
    expect(formatDurationMs(83_000)).toBe("1:23");
  });

  it("formats long lesson lengths without seconds", () => {
    expect(formatDurationMs(3_661_000)).toBe("1h 1m");
  });
});
