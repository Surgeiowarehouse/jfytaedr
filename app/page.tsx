import Image from "next/image";
import { DoorArt } from "@/components/door-art";
import { Icon, Seal } from "@/components/icons";
import { PassageLink } from "@/components/passage";

const invitations = [
  {
    id: "submission",
    number: "I",
    kanji: "支配",
    label: "ВОЛЯ",
    title: (
      <>
        Искусство
        <br />
        подчинения
      </>
    ),
    description: "Не следуй за силой. Стань её источником.",
    detail: "01 — ВЛАСТЬ НАД СОБОЙ",
  },
  {
    id: "beyond",
    number: "II",
    kanji: "超越",
    label: "ВОСПРИЯТИЕ",
    title: (
      <>
        За гранью
        <br />
        человеческого
      </>
    ),
    description: "Мир больше, чем тебе позволили увидеть.",
    detail: "02 — ДРУГОЙ ВЗГЛЯД",
  },
  {
    id: "silence",
    number: "III",
    kanji: "静寂",
    label: "ПРЕВОСХОДСТВО",
    title: (
      <>
        Тишина
        <br />
        сильнейших
      </>
    ),
    description: "Настоящую власть не нужно доказывать.",
    detail: "03 — ВНУТРЕННИЙ ПОРЯДОК",
  },
] as const;

export default function Home() {
  return (
    <div className="sanctum">
      <a className="skip-link" href="#main">
        К содержимому
      </a>
      <header className="site-header">
        <a href="#" className="wordmark" aria-label="Гето — на главную">
          <Seal />
          <span>
            ГЕТО<small>ЗАКРЫТЫЙ КРУГ</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Основная навигация">
          <a href="#philosophy">Философия</a>
          <a href="#invitations">
            Посвящения<span className="nav-count">03</span>
          </a>
        </nav>
        <PassageLink href="/messenger" className="private-link">
          <span className="status-dot" />
          Личное обращение
          <Icon name="diagonal" />
        </PassageLink>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-index" aria-hidden="true">
            <span>私的領域</span>
            <span>EST. IN SILENCE</span>
          </div>
          <div className="hero-copy">
            <div className="eyebrow">
              <span />
              ТЕРРИТОРИЯ ИЗБРАННЫХ
            </div>
            <h1 id="hero-title">
              Не каждый
              <br />
              достоин <em>войти.</em>
            </h1>
            <p className="hero-description">
              Большинство остаётся по ту сторону.
              <br />
              Ты ведь пришёл не за этим.
            </p>
            <a href="#invitations" className="text-link hero-cta">
              Переступить порог
              <Icon name="arrow" />
            </a>
            <div className="hero-note">
              <span className="tiny-seal">傑</span>
              <p>
                Здесь не обещают перемен.
                <br />
                Здесь ими становятся.
              </p>
            </div>
          </div>
          <div className="hero-visual">
            <span className="hero-kanji" aria-hidden="true">
              夏油
              <br />傑
            </span>
            <span className="visual-caption" aria-hidden="true">
              SUGURU GETO · 呪霊操術
            </span>
            <Image
              className="geto-portrait"
              src="/art/geto.svg"
              width={800}
              height={940}
              alt="Сугуру Гето в тёмных одеждах держит сферу проклятой энергии"
              priority
              unoptimized
            />
            <div className="portrait-quote">
              <span className="quote-rule" />
              <p>
                «У каждого есть место.
                <br />Я помогу тебе найти своё.»
              </p>
              <span>СУГУРУ ГЕТО</span>
            </div>
            <span className="visual-coordinate" aria-hidden="true">
              特級 · 01
            </span>
          </div>
          <div className="hero-bottom">
            <a href="#invitations">
              <span className="scroll-line" />
              НЕ СПЕШИ. ТЫ УЖЕ ЗДЕСЬ.
              <Icon name="down" />
            </a>
            <span>
              ДОСТУП НЕ ДЛЯ ВСЕХ<span className="small-diamond">◇</span>
            </span>
          </div>
        </section>

        <section
          className="invitations"
          id="invitations"
          aria-labelledby="invitations-title"
        >
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span />
                ТРИ СТУПЕНИ. ОДИН ПУТЬ.
              </div>
              <h2 id="invitations-title">
                По ту сторону <em>обычного.</em>
              </h2>
            </div>
            <p>
              Это не уроки. Это приглашения.
              <br />
              Выбери, с чего начнётся твой путь.
            </p>
          </div>
          <div className="doors">
            {invitations.map((invitation) => (
              <PassageLink
                key={invitation.id}
                href={`/messenger?invitation=${invitation.id}`}
                className={`door door-${invitation.id}`}
                label={`Открыть приглашение «${invitation.id === "submission" ? "Искусство подчинения" : invitation.id === "beyond" ? "За гранью человеческого" : "Тишина сильнейших"}»`}
              >
                <div className="door-top">
                  <span>{invitation.number}</span>
                  <span>{invitation.label}</span>
                  <span className="door-kanji">{invitation.kanji}</span>
                </div>
                <DoorArt kind={invitation.id} />
                <div className="door-copy">
                  <span className="door-detail">{invitation.detail}</span>
                  <h3>{invitation.title}</h3>
                  <p>{invitation.description}</p>
                  <div className="door-enter">
                    <span>Принять приглашение</span>
                    <Icon name="diagonal" />
                  </div>
                </div>
              </PassageLink>
            ))}
          </div>
          <div className="invitations-footnote">
            <span className="small-diamond">◇</span>Дверь открывается не
            каждому. Но ты можешь постучать.
          </div>
        </section>

        <section
          className="philosophy"
          id="philosophy"
          aria-labelledby="philosophy-title"
        >
          <div className="philosophy-symbol" aria-hidden="true">
            選
          </div>
          <div className="philosophy-label">
            <span className="eyebrow">НЕ ДЛЯ БОЛЬШИНСТВА</span>
            <span className="philosophy-number">— 00</span>
          </div>
          <div className="philosophy-copy">
            <h2 id="philosophy-title">
              Сила начинается
              <br />с права <em>выбирать.</em>
            </h2>
            <p>
              Чужие правила. Чужие пределы. Чужая жизнь.
              <br />
              Оставь это за дверью.
            </p>
            <PassageLink href="/messenger" className="text-link">
              Теперь твой ход
              <Icon name="arrow" />
            </PassageLink>
          </div>
          <Seal className="philosophy-seal" />
        </section>
      </main>

      <footer className="site-footer">
        <a href="#" className="footer-brand">
          <Seal />
          ГЕТО<span>© {new Date().getFullYear()}</span>
        </a>
        <span className="footer-motto">Тишина — тоже ответ.</span>
        <span className="footer-signature">
          НЕЗАВИСИМЫЙ ФАН-ПРОЕКТ<span className="small-diamond">◇</span>
        </span>
      </footer>
    </div>
  );
}
