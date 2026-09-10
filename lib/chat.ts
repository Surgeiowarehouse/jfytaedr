export type Attachment = {
  name: string;
  mime: string;
  dataUrl: string;
  size: number;
};
export type ChatMessage = {
  id: string;
  text: string;
  createdAt: number;
  attachment?: Attachment;
};

export const STORAGE_KEY = "geto.messages.v1";
export const MAX_MESSAGE_LENGTH = 4000;
export const MAX_MESSAGES = 100;
export const MAX_FILE_BYTES = 1024 * 1024;
export const MAX_STORAGE_CHARS = 3_000_000;
export const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "application/pdf",
  "text/plain",
];
export const INVITATIONS: Record<string, string> = {
  submission: "Искусство подчинения",
  beyond: "За гранью человеческого",
  silence: "Тишина сильнейших",
};

export function normalizeText(text: string): string {
  return text.trim().slice(0, MAX_MESSAGE_LENGTH);
}

export function isAttachment(value: unknown): value is Attachment {
  if (!value || typeof value !== "object") return false;
  const a = value as Partial<Attachment>;
  return (
    typeof a.name === "string" &&
    a.name.length > 0 &&
    a.name.length <= 255 &&
    typeof a.mime === "string" &&
    ALLOWED_TYPES.includes(a.mime) &&
    typeof a.size === "number" &&
    a.size > 0 &&
    a.size <= MAX_FILE_BYTES &&
    typeof a.dataUrl === "string" &&
    a.dataUrl.length <= Math.ceil((MAX_FILE_BYTES * 4) / 3) + 100 &&
    a.dataUrl.startsWith(`data:${a.mime};base64,`) &&
    /^[A-Za-z0-9+/]*={0,2}$/.test(a.dataUrl.slice(a.dataUrl.indexOf(",") + 1))
  );
}

export function parseMessages(raw: string | null): ChatMessage[] {
  if (!raw || raw.length > MAX_STORAGE_CHARS) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>(["greeting"]);
    return parsed
      .filter((value): value is ChatMessage => {
        if (!value || typeof value !== "object") return false;
        const m = value as Partial<ChatMessage>;
        if (
          typeof m.id !== "string" ||
          m.id.length === 0 ||
          m.id.length > 100 ||
          seen.has(m.id)
        )
          return false;
        if (typeof m.text !== "string" || m.text.length > MAX_MESSAGE_LENGTH)
          return false;
        if (
          typeof m.createdAt !== "number" ||
          !Number.isFinite(m.createdAt) ||
          m.createdAt <= 0 ||
          m.createdAt > 8.64e15
        )
          return false;
        if (m.attachment !== undefined && !isAttachment(m.attachment))
          return false;
        if (!normalizeText(m.text) && !m.attachment) return false;
        seen.add(m.id);
        return true;
      })
      .slice(-MAX_MESSAGES)
      .map(({ id, text, createdAt, attachment }) => ({
        id,
        text,
        createdAt,
        ...(attachment ? { attachment } : {}),
      }));
  } catch {
    return [];
  }
}

export function serializeMessages(messages: ChatMessage[]): string {
  const serialized = JSON.stringify(messages.slice(-MAX_MESSAGES));
  if (serialized.length > MAX_STORAGE_CHARS)
    throw new Error(
      "Хранилище заполнено. Удали историю, чтобы отправить новый файл.",
    );
  return serialized;
}

export function formatBytes(bytes: number): string {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} КБ`
    : `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}
