// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { getSessionUser, isLoggedIn, login, logout, signUp } from "./authStorage";
import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "./eventStorage";

const input = { title: "Team lunch", description: "", date: "2026-11-05", time: "12:30", location: "Canteen" };

beforeEach(() => localStorage.clear());

describe("accounts", () => {
  it("signs up, logs out and logs back in", () => {
    expect(signUp({ name: "Sam", email: "sam@example.com", password: "secret1" })).toEqual({ ok: true });
    expect(getSessionUser()?.name).toBe("Sam");
    logout();
    expect(isLoggedIn()).toBe(false);
    expect(login("SAM@example.com", "secret1")).toEqual({ ok: true });
    expect(isLoggedIn()).toBe(true);
  });

  it("refuses a duplicate email and a wrong password", () => {
    signUp({ name: "Sam", email: "sam@example.com", password: "secret1" });
    expect(signUp({ name: "Other", email: "Sam@Example.com", password: "secret2" })).toEqual({ ok: false, message: "Email already registered." });
    expect(login("sam@example.com", "nope")).toEqual({ ok: false, message: "Wrong password." });
    expect(login("who@example.com", "x")).toEqual({ ok: false, message: "No account found with that email." });
  });

  it("ignores corrupted storage instead of crashing", () => {
    localStorage.setItem("es_users", "{not json");
    expect(getSessionUser()).toBeNull();
    localStorage.setItem("es_users", JSON.stringify([{ id: "1", name: "", email: "bad", password: "x" }]));
    expect(login("bad", "x")).toEqual({ ok: false, message: "No account found with that email." });
  });
});

describe("events", () => {
  it("creates, reads, updates and deletes an event", () => {
    const created = createEvent(input);
    expect(created.ok).toBe(true);
    if (!created.ok) return;
    const id = created.event.id;

    expect(getEventById(id)?.title).toBe("Team lunch");
    const updated = updateEvent(id, { ...input, title: "Team dinner" });
    expect(updated.ok && updated.event.title).toBe("Team dinner");

    expect(deleteEvent(id)).toEqual({ ok: true });
    expect(getEvents()).toEqual([]);
    expect(deleteEvent(id)).toEqual({ ok: false, message: "Event not found." });
  });

  it("validates input with the schema", () => {
    expect(createEvent({ ...input, title: "  " })).toEqual({ ok: false, message: "Title is required" });
    expect(createEvent({ ...input, date: "" })).toEqual({ ok: false, message: "Date is required" });
    expect(getEvents()).toEqual([]);
  });

  it("lists the newest event first", () => {
    localStorage.setItem(
      "es_events",
      JSON.stringify([
        { id: "a", ...input, title: "Older", createdAt: "2026-01-01T10:00:00.000Z", updatedAt: "2026-01-01T10:00:00.000Z" },
        { id: "b", ...input, title: "Newer", createdAt: "2026-02-01T10:00:00.000Z", updatedAt: "2026-02-01T10:00:00.000Z" },
        { id: "c", title: "" },
      ]),
    );
    expect(getEvents().map((e) => e.title)).toEqual(["Newer", "Older"]);
  });
});
