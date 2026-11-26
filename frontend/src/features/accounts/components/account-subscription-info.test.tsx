import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AccountSubscriptionInfo } from "./account-subscription-info";

describe("AccountSubscriptionInfo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 26, 12));
  });
  afterEach(() => vi.useRealTimers());

  it("shows 19 calendar days and a visible sibling seller link", () => {
    render(<AccountSubscriptionInfo expiresOn="2026-12-15" sellerUrl="https://example.com/seller" />);
    expect(screen.getByText(/19 days left/)).toBeVisible();
    expect(screen.getByText(/15\.12\.2026/)).toBeVisible();
    const link = screen.getByRole("link", { name: "Open seller cabinet" });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute("href", "https://example.com/seller");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.closest("button")).toBeNull();
  });

  it("handles last day, expiry, link-only and missing metadata", () => {
    const { rerender, container } = render(<AccountSubscriptionInfo expiresOn="2026-11-26" />);
    expect(screen.getByText(/Last day today/)).toBeVisible();
    rerender(<AccountSubscriptionInfo expiresOn="2026-11-25" />);
    expect(screen.getByText(/Subscription expired/)).toBeVisible();
    rerender(<AccountSubscriptionInfo sellerUrl="https://example.com" />);
    expect(screen.getByRole("link")).toBeVisible();
    rerender(<AccountSubscriptionInfo />);
    expect(container).toBeEmptyDOMElement();
  });

  it("updates at midnight and when returning to the page", () => {
    vi.setSystemTime(new Date(2026, 10, 26, 23, 59, 59));
    render(<AccountSubscriptionInfo expiresOn="2026-11-27" />);
    expect(screen.getByText(/1 day left/)).toBeVisible();
    act(() => vi.advanceTimersByTime(1100));
    expect(screen.getByText(/Last day today/)).toBeVisible();
    vi.setSystemTime(new Date(2026, 10, 28, 12));
    fireEvent(document, new Event("visibilitychange"));
    expect(screen.getByText(/Subscription expired/)).toBeVisible();
  });

  it.each([[2026, 2, 7, "2026-03-09"], [2026, 9, 31, "2026-11-02"]] as const)(
    "counts calendar dates across DST boundaries (%s-%s-%s)", (year, month, day, end) => {
      vi.setSystemTime(new Date(year, month, day, 12));
      render(<AccountSubscriptionInfo expiresOn={end} />);
      expect(screen.getByText(/2 days left/)).toBeVisible();
    },
  );
});
