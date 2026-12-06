import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { articles } from '../data/articles'
import { formatDate, t } from '../data/brand'
import { useLanguage } from '../hooks/useLanguage'
import './JournalPage.css'

export function JournalPage() {
  const { lang, copy } = useLanguage()

  return (
    <article className="page-shell">
      <PageMeta
        title={lang === 'ru' ? 'Журнал — ТИШЬ' : 'Journal — TISH'}
        description={copy.journal.lead}
      />
      <header className="wrap page-head">
        <p className="kicker">{lang === 'ru' ? 'Журнал' : 'Journal'}</p>
        <h1 className="display">{copy.journal.title}</h1>
        <p className="lead">{copy.journal.lead}</p>
      </header>
      <div className="wrap journal-list">
        {articles.map((article, index) => (
          <Link
            key={article.id}
            to={`/journal/${article.slug}`}
            className={`journal-row ${index === 0 ? 'is-lead' : ''}`}
            style={{ background: article.cover.wash }}
          >
            <span>
              {formatDate(article.date, lang)} · {article.readMinutes} {copy.journal.minutes}
            </span>
            <h2 className="display">{t(article.title, lang)}</h2>
            <p>{t(article.excerpt, lang)}</p>
          </Link>
        ))}
      </div>
    </article>
  )
}
