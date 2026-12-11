import { useTranslation } from 'react-i18next';
import { Page } from '../components/Showcase';
export default function TechHub() {
  const { t } = useTranslation();
  return <Page title={t('showcase.development')}><p className="lead">{t('showcase.inDevelopment')}</p><dl className="tech-list"><div><dt>Unity 6</dt><dd>C# · 2D</dd></div><div><dt>React + Vite</dt><dd>Vercel</dd></div><div><dt>Epic Online Services</dt><dd>Identity · Cloud Saves · Leaderboards</dd></div></dl><section className="panel"><h2>{t('showcase.campaign')}</h2><p>{t('showcase.world')}</p><p>{t('showcase.platformsA')}</p><p>{t('showcase.requirementsA')}</p></section></Page>;
}
