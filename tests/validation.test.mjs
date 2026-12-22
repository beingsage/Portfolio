import test from "node:test";
import assert from "node:assert/strict";
import { validateContactForm, sanitizeInput } from "../src/lib/validation.ts";

test("validateContactForm passes with valid inputs", () => {
  const result = validateContactForm({
    name: "Taylor Morgan",
    email: "taylor@example.com",
    message: "Hello, let's talk about machine learning projects!",
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test("validateContactForm fails when name is empty", () => {
  const result = validateContactForm({
    name: "   ",
    email: "taylor@example.com",
    message: "Valid message",
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.name, "Name is required.");
});

test("validateContactForm fails with invalid email format", () => {
  const result = validateContactForm({
    name: "Taylor",
    email: "not-an-email",
    message: "Valid message",
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.email, "Please enter a valid email address.");
});

test("validateContactForm detects honeypot bot trap", () => {
  const result = validateContactForm({
    name: "Bot",
    email: "bot@spam.com",
    message: "Spam message",
    hp: "spam-bot-value",
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.hp, "Bot detected.");
});

test("sanitizeInput strips HTML tags to prevent XSS", () => {
  const dirty = "<script>alert('xss')</script>Hello World";
  const clean = sanitizeInput(dirty);
  assert.equal(clean.includes("<"), false);
  assert.equal(clean.includes(">"), false);
});
