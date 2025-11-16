import type { Article } from "../types/article";
import css from "./ArticleList.module.css";

interface ArticleListProps {
  items: Article[];
}

export default function ArticleList({ items }: ArticleListProps) {
  return (
    <ul className={css.list}>
      {items.map((item) => (
        <li key={item.story_id}>
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer noopener"
            className={css.link}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
