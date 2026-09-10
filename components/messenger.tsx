"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { Icon, Seal } from "@/components/icons";
import { PassageLink } from "@/components/passage";
import {
  ALLOWED_TYPES,
  formatBytes,
  MAX_FILE_BYTES,
  MAX_MESSAGE_LENGTH,
  MAX_MESSAGES,
  normalizeText,
  parseMessages,
  serializeMessages,
  STORAGE_KEY,
} from "@/lib/chat";
import type { Attachment, ChatMessage } from "@/lib/chat";

const GREETING = "Привет. Ты хотел что-то?";
const EMOJI = [
  "🖤",
  "👁️",
  "🌑",
  "🕯️",
  "🪷",
  "✨",
  "🤝",
  "💭",
  "🙂",
  "😌",
  "🤔",
  "👍",
];

function Avatar({ large = false }: { large?: boolean }) {
  return (
    <span className={`avatar ${large ? "avatar-large" : ""}`}>
      <Image src="/art/geto.svg" alt="" width={80} height={94} unoptimized />
    </span>
  );
}

function timeLabel(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function dateLabel(timestamp: number) {
  const date = new Date(timestamp);
  const today = new Date();
  if (date.toDateString() === today.toDateString()) return "Сегодня";
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    ...(date.getFullYear() !== today.getFullYear() ? { year: "numeric" } : {}),
  });
}

export function Messenger({ invitation }: { invitation: string | null }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [openedAt, setOpenedAt] = useState(0);
  const [draft, setDraft] = useState("");
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [readingFile, setReadingFile] = useState(false);
  const [error, setError] = useState("");
  const [chatFilter, setChatFilter] = useState("");
  const [messageFilter, setMessageFilter] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [mobileList, setMobileList] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDialogElement>(null);
  const clearRef = useRef<HTMLDialogElement>(null);
  const moreRef = useRef<HTMLDetailsElement>(null);
  const readerRef = useRef<FileReader | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        setMessages(parseMessages(localStorage.getItem(STORAGE_KEY)));
      } catch {
        setError(
          "Хранилище недоступно. Сообщения останутся только до закрытия страницы.",
        );
      }
      setOpenedAt(Date.now());
      setLoaded(true);
    });
    return () => {
      active = false;
      readerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, loaded, messageFilter]);

  function openProfile() {
    if (moreRef.current) moreRef.current.open = false;
    profileRef.current?.showModal();
  }

  function submit(event?: FormEvent) {
    event?.preventDefault();
    const text = normalizeText(draft);
    if ((!text && !attachment) || !loaded || readingFile) return;
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      text,
      createdAt: Date.now(),
      ...(attachment ? { attachment } : {}),
    };
    const next = [...messages, message].slice(-MAX_MESSAGES);
    let serialized: string;
    try {
      serialized = serializeMessages(next);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось сохранить сообщение.",
      );
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      setError("");
    } catch {
      setError(
        "Не удалось сохранить историю. Новое сообщение останется только до закрытия страницы.",
      );
    }
    setMessages(next);
    setDraft("");
    setAttachment(null);
    setEmojiOpen(false);
    if (inputRef.current) {
      inputRef.current.style.height = "24px";
      inputRef.current.focus();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
    if (event.key === "Escape") setEmojiOpen(false);
  }

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError(
        "Выбери изображение PNG, JPG, GIF, WebP, PDF или текстовый файл.",
      );
      return;
    }
    if (file.size > MAX_FILE_BYTES || file.size === 0) {
      setError("Размер файла должен быть от 1 байта до 1 МБ.");
      return;
    }
    setError("");
    setReadingFile(true);
    readerRef.current?.abort();
    const reader = new FileReader();
    readerRef.current = reader;
    reader.onload = () => {
      setAttachment({
        name: file.name.slice(0, 255),
        mime: file.type,
        size: file.size,
        dataUrl: String(reader.result),
      });
      setReadingFile(false);
      inputRef.current?.focus();
    };
    reader.onerror = () => {
      setError("Не удалось прочитать файл. Попробуй ещё раз.");
      setReadingFile(false);
    };
    reader.readAsDataURL(file);
  }

  function clearHistory() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setMessages([]);
      setError("");
      setOpenedAt(Date.now());
      setMessageFilter("");
      clearRef.current?.close();
    } catch {
      setError(
        "Не удалось удалить сохранённую историю: доступ к хранилищу заблокирован.",
      );
      clearRef.current?.close();
    }
  }

  const chatVisible = "гето".includes(
    chatFilter.trim().toLocaleLowerCase("ru"),
  );
  const lastMessage = messages.at(-1);
  const filter = messageFilter.trim().toLocaleLowerCase("ru");
  const greetingAt = messages[0]?.createdAt ?? openedAt;
  const allMessages = [
    { id: "greeting", text: GREETING, createdAt: greetingAt },
    ...messages,
  ];
  const visibleMessages = allMessages.filter((m) =>
    `${m.text} ${"attachment" in m ? (m.attachment?.name ?? "") : ""}`
      .toLocaleLowerCase("ru")
      .includes(filter),
  );

  return (
    <main className={`messenger ${mobileList ? "show-mobile-list" : ""}`}>
      <aside className="chat-sidebar" aria-label="Список чатов">
        <div className="sidebar-top">
          <details className="chat-menu sidebar-menu">
            <summary aria-label="Меню">
              <Icon name="menu" />
            </summary>
            <div className="menu-panel">
              <PassageLink href="/">
                <Icon name="back" />
                Вернуться к порогу
              </PassageLink>
              <button type="button" onClick={openProfile}>
                <Icon name="info" />
                Об этом пространстве
              </button>
            </div>
          </details>
          <label className="chat-search">
            <Icon name="search" />
            <input
              type="search"
              value={chatFilter}
              onChange={(e) => setChatFilter(e.target.value)}
              placeholder="Поиск"
              aria-label="Поиск чатов"
            />
          </label>
        </div>
        {chatVisible ? (
          <button
            type="button"
            className="chat-row selected"
            onClick={() => setMobileList(false)}
            aria-label="Открыть чат с Гето"
            aria-current="true"
          >
            <Avatar />
            <span className="chat-row-copy">
              <span className="chat-row-title">
                Гето
                <time>
                  {loaded ? timeLabel(lastMessage?.createdAt ?? openedAt) : ""}
                </time>
              </span>
              <span className="chat-preview">
                {lastMessage ? (
                  <>
                    <span>Вы: </span>
                    {lastMessage.text || lastMessage.attachment?.name}
                  </>
                ) : (
                  GREETING
                )}
              </span>
            </span>
            <span className="chat-pin" aria-hidden="true">
              <Icon name="pin" width={14} height={14} />
            </span>
          </button>
        ) : (
          <p className="chat-empty">Чаты не найдены</p>
        )}
        <div className="sidebar-bottom">
          <PassageLink href="/" className="sidebar-brand">
            <Seal />
            <span>ЗАКРЫТЫЙ КРУГ</span>
            <Icon name="diagonal" />
          </PassageLink>
          <p>Локальное пространство. Только ты и тишина.</p>
        </div>
      </aside>

      <section className="chat-main" aria-label="Переписка с Гето">
        <header className="chat-header">
          <button
            className="icon-button mobile-back"
            type="button"
            aria-label="К списку чатов"
            onClick={() => setMobileList(true)}
          >
            <Icon name="back" />
          </button>
          <button
            type="button"
            className="contact-profile"
            onClick={openProfile}
          >
            <Avatar />
            <span>
              <strong>Гето</strong>
              <small>был недавно</small>
            </span>
          </button>
          <div className="chat-header-actions">
            <button
              type="button"
              className={`icon-button ${searchOpen ? "is-active" : ""}`}
              aria-label={
                searchOpen ? "Закрыть поиск сообщений" : "Поиск сообщений"
              }
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMessageFilter("");
              }}
            >
              <Icon name="search" />
            </button>
            <details ref={moreRef} className="chat-menu">
              <summary aria-label="Действия с чатом">
                <Icon name="more" />
              </summary>
              <div className="menu-panel">
                <button type="button" onClick={openProfile}>
                  <Icon name="info" />
                  Информация
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (moreRef.current) moreRef.current.open = false;
                    clearRef.current?.showModal();
                  }}
                >
                  <Icon name="trash" />
                  Очистить историю
                </button>
                <PassageLink href="/">
                  <Icon name="back" />
                  Вернуться к порогу
                </PassageLink>
              </div>
            </details>
          </div>
        </header>
        {searchOpen && (
          <div className="message-search">
            <Icon name="search" />
            <input
              type="search"
              aria-label="Найти в переписке"
              placeholder="Найти в переписке"
              value={messageFilter}
              onChange={(e) => setMessageFilter(e.target.value)}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setSearchOpen(false);
                  setMessageFilter("");
                }
              }}
            />
            <span aria-live="polite">
              {filter ? `${visibleMessages.length} найдено` : ""}
            </span>
          </div>
        )}
        <div className="chat-wallpaper" aria-hidden="true">
          <span>傑</span>
        </div>
        <div
          ref={listRef}
          className="message-list"
          role="log"
          aria-label="Сообщения"
          aria-live="polite"
          aria-relevant="additions"
          aria-busy={!loaded}
        >
          <div className="message-column">
            {loaded &&
              visibleMessages.map((message, index) => {
                const incoming = message.id === "greeting";
                const file =
                  "attachment" in message ? message.attachment : undefined;
                const previous = visibleMessages[index - 1];
                const newDay =
                  !previous ||
                  new Date(previous.createdAt).toDateString() !==
                    new Date(message.createdAt).toDateString();
                return (
                  <div key={message.id} className="message-group">
                    {newDay && (
                      <div className="date-divider">
                        <span>{dateLabel(message.createdAt)}</span>
                      </div>
                    )}
                    <div
                      className={`message-bubble ${incoming ? "incoming" : "outgoing"}`}
                    >
                      {file && (
                        <a
                          className="message-file"
                          href={file.dataUrl}
                          download={file.name}
                        >
                          {file.mime.startsWith("image/") ? (
                            <Image
                              className="attachment-image"
                              src={file.dataUrl}
                              alt={file.name}
                              width={280}
                              height={210}
                              unoptimized
                            />
                          ) : (
                            <span className="file-icon">
                              <Icon name="file" />
                            </span>
                          )}
                          <span className="file-caption">
                            <strong>{file.name}</strong>
                            <small>{formatBytes(file.size)} · Скачать</small>
                          </span>
                        </a>
                      )}
                      {message.text && <p>{message.text}</p>}
                      <span className="message-time">
                        <time
                          dateTime={new Date(message.createdAt).toISOString()}
                        >
                          {timeLabel(message.createdAt)}
                        </time>
                        {!incoming && (
                          <span title="Сохранено в локальном чате">
                            <Icon name="check" />
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            {loaded && filter && visibleMessages.length === 0 && (
              <div className="no-messages">Сообщения не найдены</div>
            )}
          </div>
        </div>
        <div className="composer-area">
          <div className="composer-column">
            {invitation && (
              <div className="invitation-context">
                <span>ПРИГЛАШЕНИЕ</span>
                {invitation}
                <Icon name="diagonal" />
              </div>
            )}
            {error && (
              <div className="chat-error" role="alert">
                <span>{error}</span>
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Закрыть уведомление"
                  onClick={() => setError("")}
                >
                  <Icon name="close" />
                </button>
              </div>
            )}
            {attachment && (
              <div className="pending-attachment">
                <Icon name="file" />
                <span>
                  {attachment.name}
                  <small>{formatBytes(attachment.size)}</small>
                </span>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Убрать вложение"
                  onClick={() => setAttachment(null)}
                >
                  <Icon name="close" />
                </button>
              </div>
            )}
            {emojiOpen && (
              <div
                className="emoji-panel"
                role="group"
                aria-label="Выбор эмодзи"
              >
                {EMOJI.map((emoji) => (
                  <button
                    type="button"
                    key={emoji}
                    onClick={() => {
                      setDraft((value) =>
                        (value + emoji).slice(0, MAX_MESSAGE_LENGTH),
                      );
                      setEmojiOpen(false);
                      inputRef.current?.focus();
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
            <form className="composer" onSubmit={submit}>
              <button
                type="button"
                className={`icon-button ${emojiOpen ? "is-active" : ""}`}
                aria-label="Выбрать эмодзи"
                aria-expanded={emojiOpen}
                onClick={() => setEmojiOpen(!emojiOpen)}
              >
                <Icon name="smile" />
              </button>
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  e.target.style.height = "24px";
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 144)}px`;
                }}
                onKeyDown={onKeyDown}
                placeholder="Сообщение"
                aria-label="Сообщение"
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={!loaded}
              />
              <input
                ref={fileRef}
                className="visually-hidden"
                type="file"
                accept={ALLOWED_TYPES.join(",")}
                onChange={chooseFile}
                tabIndex={-1}
                aria-label="Файл для вложения"
              />
              <button
                type="button"
                className="icon-button attach-button"
                aria-label="Прикрепить файл до 1 МБ"
                onClick={() => fileRef.current?.click()}
                disabled={readingFile || !loaded}
              >
                <Icon name="clip" />
              </button>
              <button
                type="submit"
                className="send-button"
                aria-label="Отправить сообщение"
                disabled={
                  (!draft.trim() && !attachment) || !loaded || readingFile
                }
              >
                <Icon name="send" />
              </button>
            </form>
            <p className="local-notice">
              Демо-чат · Сообщения хранятся в этом браузере и никуда не
              отправляются
            </p>
          </div>
        </div>
      </section>

      <dialog
        ref={profileRef}
        className="profile-dialog"
        aria-label="Информация о Гето"
        onClick={(e) => {
          if (e.target === e.currentTarget) profileRef.current?.close();
        }}
      >
        <div className="dialog-inner">
          <button
            type="button"
            className="icon-button dialog-close"
            aria-label="Закрыть информацию"
            onClick={() => profileRef.current?.close()}
          >
            <Icon name="close" />
          </button>
          <Avatar large />
          <h2>Гето</h2>
          <span className="profile-status">был недавно</span>
          <div className="profile-divider" />
          <p className="profile-bio">
            «У каждого есть место.
            <br />Я помогу тебе найти своё.»
          </p>
          <p className="profile-disclaimer">
            Независимый фан-проект. Это демонстрационный мессенджер, не Telegram
            и не связь с реальным человеком. Автоматических ответов нет.
          </p>
          <p className="profile-disclaimer">
            До 100 последних сообщений сохраняются только в этом браузере. Файлы
            до 1 МБ, общая история до 3 МБ. Не отправляй конфиденциальные
            данные.
          </p>
        </div>
      </dialog>
      <dialog
        ref={clearRef}
        className="confirm-dialog"
        aria-label="Очистить историю?"
      >
        <div className="dialog-inner">
          <h2>Очистить историю?</h2>
          <p>
            Твои сообщения и файлы будут удалены из этого браузера. Первое
            сообщение Гето останется.
          </p>
          <div className="dialog-actions">
            <button type="button" onClick={() => clearRef.current?.close()}>
              Отмена
            </button>
            <button
              type="button"
              className="danger-action"
              onClick={clearHistory}
            >
              Удалить
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
