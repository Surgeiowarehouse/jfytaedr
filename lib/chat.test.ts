import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formatBytes,
  isAttachment,
  MAX_MESSAGES,
  MAX_STORAGE_CHARS,
  normalizeText,
  parseMessages,
  serializeMessages,
} from "./chat.ts";

const message = { id: "test", text: "Привет", createdAt: 1750000000000 };

test("trims messages and limits their length", () => {
  assert.equal(normalizeText("  Привет  \n"), "Привет");
  assert.equal(normalizeText(" \n "), "");
  assert.equal(normalizeText("я".repeat(5000)).length, 4000);
});

test("round-trips Cyrillic text and preserves line breaks", () => {
  const messages = [{ ...message, text: "Гето\nТы здесь?" }];
  assert.deepEqual(parseMessages(serializeMessages(messages)), messages);
});

test("ignores corrupt, oversized and non-array stored values", () => {
  for (const raw of [
    null,
    "{broken",
    "null",
    "42",
    "{}",
    "x".repeat(MAX_STORAGE_CHARS + 1),
  ]) {
    assert.deepEqual(parseMessages(raw), []);
  }
});

test("rejects invalid message shapes and duplicate ids", () => {
  const invalid = [
    null,
    {},
    { ...message, id: "" },
    { ...message, text: " " },
    { ...message, text: 42 },
    { ...message, createdAt: -1 },
    { ...message, createdAt: 9e15 },
    { ...message, text: "x".repeat(4001) },
  ];
  assert.deepEqual(parseMessages(JSON.stringify(invalid)), []);
  assert.deepEqual(parseMessages(JSON.stringify([message, message])), [
    message,
  ]);
});

test("allows only bounded safe attachment MIME types and data URLs", () => {
  const attachment = {
    name: "note.txt",
    mime: "text/plain",
    size: 2,
    dataUrl: "data:text/plain;base64,aGk=",
  };
  assert.equal(isAttachment(attachment), true);
  assert.equal(
    isAttachment({ ...attachment, dataUrl: "javascript:alert(1)" }),
    false,
  );
  assert.equal(
    isAttachment({
      ...attachment,
      mime: "text/html",
      dataUrl: "data:text/html;base64,aGk=",
    }),
    false,
  );
  assert.equal(isAttachment({ ...attachment, size: 2 * 1024 * 1024 }), false);
  assert.equal(
    isAttachment({ ...attachment, dataUrl: "data:text/plain;base64,<script>" }),
    false,
  );
  const fileMessage = { ...message, text: "", attachment };
  assert.deepEqual(parseMessages(serializeMessages([fileMessage])), [
    fileMessage,
  ]);
});

test("keeps the most recent 100 messages", () => {
  const messages = Array.from({ length: 110 }, (_, i) => ({
    ...message,
    id: String(i),
  }));
  const restored = parseMessages(serializeMessages(messages));
  assert.equal(restored.length, MAX_MESSAGES);
  assert.equal(restored[0].id, "10");
});

test("does not silently discard attachments to fit the storage budget", () => {
  assert.throws(
    () =>
      serializeMessages([{ ...message, text: "x".repeat(MAX_STORAGE_CHARS) }]),
    /Хранилище заполнено/,
  );
});

test("formats file sizes", () => {
  assert.equal(formatBytes(20), "1 КБ");
  assert.equal(formatBytes(2048), "2 КБ");
  assert.equal(formatBytes(1024 * 1024), "1.0 МБ");
});
