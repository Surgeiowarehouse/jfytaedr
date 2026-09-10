import { PassageLink } from "@/components/passage";
import { Icon, Seal } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="not-found">
      <Seal />
      <span className="eyebrow">404 · ЗАКРЫТАЯ ДВЕРЬ</span>
      <h1>
        Здесь тебя
        <br />
        не <em>ждали.</em>
      </h1>
      <PassageLink href="/" className="text-link">
        Вернуться к порогу
        <Icon name="arrow" />
      </PassageLink>
    </main>
  );
}
