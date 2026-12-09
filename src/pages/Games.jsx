/** Shared home links and dedicated pages for the two Axiom Force games. */
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalePath } from '../components/Showcase';
import { gameTitles } from './gameTitles';

// Track names and challenges follow the racing repository's GAME_OUTLINE.md.
const cups = [
  ['City Cup', [
    ['Little Tokyo–Skyport', 'Tight market turns open into broad Skyport lanes.'],
    ['Concrete Wards Viaduct', 'Linked bends under elevated roads test drift transitions.'],
    ['Stratos Docks', 'Waterfront straights lead into loading-yard chicanes.'],
    ['Rustrail Junction', 'Sweeping rail-yard corners give way to a tight switchback.'],
  ]],
  ['Skyline Cup', [
    ['Foundry Forge', 'Banked factory turns alternate with slower maintenance bends.'],
    ['Cyber Grave Circuit', 'A winding salvage yard rewards early braking and clean exits.'],
    ['Spire Outer Hull', 'A rising spiral alternates wide drift arcs with tight service bends.'],
    ['Apex Bastion Descent', 'A fortress climb leads to a long descent with blind crests.'],
  ]],
];

// World Tour circuits are generated from the road style named here; keep the names in step with the
// racing repository's WorldCircuits.cs.
const styleBlurbs = {
  harbour: 'Quayside hairpins and a harbour bridge reward a clean line.',
  coastal: 'A cliff-edge sea road with fast sweepers and blind headlands.',
  canal: 'Bridges and canal banks link short, twisting streets.',
  riverside: 'Embankment straights and river bridges favour late braking.',
  island: 'A crater-rim and lagoon road with long, flowing climbs.',
  hillside: 'Stepped hairpins climb through old quarters and drop back down.',
  mountain: 'A high pass with a mountain tunnel and steep, winding climbs.',
  desert: 'Open dunes and market lanes with fast, rocky corners.',
  grid: 'A dense street grid with an underpass and sharp city blocks.',
  plateau: 'A wide upland run with a gorge bridge and long drift arcs.',
};
const worldTour = [
  ['Europe Cup', [['Monaco Harbour Hairpins', 'harbour'], ['Amalfi Coast Road', 'coastal'], ['Eifel Forest Ring', 'mountain'], ['Lisbon Tram Hills', 'hillside'], ['Edinburgh Old Town Run', 'hillside']]],
  ['North America Cup', [['New York Avenue Grid', 'grid'], ['Pacific Coast Highway', 'coastal'], ['Mexico City Zocalo', 'grid'], ['Vancouver Seawall', 'harbour'], ['Chicago Riverwalk', 'riverside']]],
  ['South America Cup', [['Rio Corcovado Descent', 'hillside'], ['Buenos Aires Costanera', 'riverside'], ['Cartagena Walled City', 'coastal'], ['Lima Cliff Road', 'coastal'], ['Santiago Andes Pass', 'mountain']]],
  ['Africa Cup', [['Cairo Pyramid Road', 'desert'], ["Cape Town Chapman's Drive", 'coastal'], ['Marrakech Medina Loop', 'desert'], ['Lagos Lagoon Bridges', 'canal'], ['Nairobi Savanna Run', 'plateau']]],
  ['Middle East Cup', [['Dubai Marina Night', 'grid'], ['Istanbul Bosphorus Dash', 'canal'], ['Doha Corniche', 'harbour'], ['Petra Canyon Run', 'desert'], ['Tashkent Silk Road', 'plateau']]],
  ['South Asia Cup', [['Mumbai Marine Drive', 'coastal'], ['Delhi Lutyens Circuit', 'grid'], ['Colombo Galle Face', 'harbour'], ['Kathmandu Valley Climb', 'mountain'], ['Dhaka River Ghats', 'riverside']]],
  ['East Asia Cup', [['Singapore Marina Bay', 'harbour'], ['Seoul Han River', 'riverside'], ['Shanghai Bund Night', 'grid'], ['Bangkok Canal Rush', 'canal'], ['Hanoi Lake Loop', 'canal']]],
  ['Oceania Cup', [['Sydney Harbour Bridge', 'harbour'], ['Auckland Volcano Rim', 'island'], ['Reykjavik Lava Fields', 'plateau'], ['Honolulu Diamond Head', 'island'], ['Hobart Mount Wellington', 'mountain']]],
].map(([cup, tracks]) => [cup, tracks.map(([name, style]) => [name, styleBlurbs[style]])]);
cups.push(...worldTour);

/** Link to each title in the visitor's current locale. */
export function GameSelector() {
  const base = useLocalePath();
  const { t } = useTranslation();
  return <nav className="game-selector" aria-label={t('games.selector')}>
    <h2>{t('games.selector')}</h2>
    {Object.entries(gameTitles).map(([slug, title]) => (
      <Link className="button secondary" key={slug} to={`${base}/games/${slug}`}>{title}</Link>
    ))}
  </nav>;
}

/** Introduce the campaign and link to the existing gameplay and squad routes. */
export function AxiomForceGame() {
  const base = useLocalePath();
  const { t } = useTranslation();
  return <div className="showcase-page home-content">
    <header className="game-overview">
      <p className="eyebrow">{t('showcase.inDevelopment')} · 2157</p>
      <h1>{gameTitles['axiom-force']}</h1>
      <p>{t('showcase.intro')}</p>
      <div className="actions">
        <Link className="button" to={`${base}/gameplay`}>{t('showcase.explore')}</Link>
        <Link className="button secondary" to={`${base}/squad`}>{t('showcase.meet')}</Link>
      </div>
    </header>
    <section className="feature-split">
      <h2>{t('showcase.campaign')}</h2>
      <div><p>{t('showcase.combat')}</p><p>{t('showcase.world')}</p></div>
    </section>
  </div>;
}

/** Show what the racing prototype contains and its circuits, without implying that it can be downloaded. */
export function DriftCircuitGame() {
  const { t } = useTranslation();
  return <div className="showcase-page home-content">
    <header className="game-overview">
      <p className="eyebrow">{t('showcase.inDevelopment')} · 2157</p>
      <h1>{gameTitles['drift-circuit']}</h1>
      <div lang="en" dir="ltr" className="racing-copy">
        <p>A 3D arcade kart racer set in Los Angeles in 2157. Drift to build boost, choose shortcuts, and time your power-ups.</p>
        <p>A playable prototype is in development, with 48 circuits in ten cups, including a World Tour of real-world cities, time trials with ghosts, quick races, split screen for up to four players, and early online rooms. There is no public download yet.</p>
      </div>
    </header>
    <section lang="en" dir="ltr" className="racing-copy">
      <h2>Circuits</h2>
      <div className="circuit-cups">
        {cups.map(([cup, tracks]) => (
          <section key={cup}>
            <h3>{cup}</h3>
            <dl>{tracks.map(([name, challenge]) => (
              <div key={name}><dt>{name}</dt><dd>{challenge}</dd></div>
            ))}</dl>
          </section>
        ))}
      </div>
    </section>
  </div>;
}
