/*
  The advent calendar: which doors may open today, and the card behind each one.
  The days themselves (titles, texts, links) are in jours.js.
*/
(() => {
  const NB_PORTES = 24;
  const date = (n) => `${n === 1 ? '1er' : n} décembre`;

  // Every sentence the script writes, in one place.
  const TEXTES = {
    avant: 'Première porte le 1er décembre',
    apres: 'Toutes les portes sont ouvertes',
    boutonJour: (n) => `Ouvrir la porte du ${date(n)}`,
    boutonVoir: 'Voir le calendrier',
    patience: (n) => `Patience, cette porte s’ouvre le ${date(n)}.`,
    titreParDefaut: 'L’action du jour',
    bientotTitre: 'Bientôt',
    bientotTexte: 'L’action de ce jour arrive très vite. Reviens un peu plus tard.',
    exempleTitre: 'Exemple de titre',
    exempleTexte: 'Ici, une phrase courte sur l’action. Ce texte ne s’affiche qu’en mode test.',
    test: (n) =>
      n === 0 ? 'Mode test, avant le 1er décembre' : n > NB_PORTES ? 'Mode test, après le 24 décembre' : `Mode test, le ${date(n)}`,
  };

  const annee = typeof ANNEE === 'number' ? ANNEE : 2026;
  const jours = typeof JOURS === 'object' ? JOURS : {};
  if (typeof JOURS !== 'object') console.error('jours.js could not be read: every door shows « Bientôt ».');

  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel) => document.querySelector(sel);
  const liste = $('[data-portes]');
  const modele = $('[data-modele]');
  const carte = $('[data-carte]');
  const message = $('[data-message]');
  const cta = $('[data-cta]');

  // ?jour=5 acts as if it were 5 December (0 = before, 25 = after).
  // Only on this computer and on the github.io prototype, never on the real address.
  function jourDeTest() {
    const hote = location.hostname;
    const permis = hote === 'localhost' || hote === '127.0.0.1' || hote.endsWith('.github.io');
    const valeur = new URLSearchParams(location.search).get('jour');
    if (!permis || !/^\d{1,2}$/.test(valeur || '')) return null;
    return Math.min(Number(valeur), NB_PORTES + 1);
  }

  // Today in Paris, whatever the visitor's time zone: 0 before December, 1–24, 25 after the 24th.
  function jourCourant() {
    const test = jourDeTest();
    if (test !== null) return test;
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(new Date());
    const val = (type) => Number(parts.find((p) => p.type === type).value);
    const [a, m, j] = [val('year'), val('month'), val('day')];
    if (a < annee || (a === annee && m < 12)) return 0;
    if (a > annee) return NB_PORTES + 1;
    return Math.min(j, NB_PORTES + 1);
  }

  // Only https and mailto links. Anything else (a typo, a javascript: link) counts as no link.
  function lienSur(lien) {
    try {
      const url = new URL(lien);
      return url.protocol === 'https:' || url.protocol === 'mailto:' ? url.href : '';
    } catch {
      return '';
    }
  }

  let courant = jourCourant();
  const ouvrable = (n) => n <= Math.min(courant, NB_PORTES);

  // The drawing behind each door. Each row starts one step further, so neighbours differ.
  // The 24th gets the Christmas star.
  const MOTIFS = ['etoile', 'coquillage', 'algue', 'moule', 'etoile-de-mer', 'corail'];
  const motif = (n) => (n === NB_PORTES ? 'etoile' : MOTIFS[(n - 1 + Math.floor((n - 1) / 6)) % MOTIFS.length]);

  function construire() {
    for (let n = 1; n <= NB_PORTES; n++) {
      const li = modele.content.firstElementChild.cloneNode(true);
      li.querySelector('button').dataset.jour = n;
      li.querySelector('.num').textContent = n;
      li.querySelector('.dedans').append($(`[data-motif="${motif(n)}"]`).content.cloneNode(true));
      liste.append(li);
    }
  }

  function mettreAJour() {
    courant = jourCourant();
    for (const bouton of liste.querySelectorAll('button')) {
      const n = Number(bouton.dataset.jour);
      const etat = !ouvrable(n) ? 'futur' : n === courant ? 'aujourdhui' : 'passe';
      bouton.parentElement.dataset.etat = etat;
      bouton.setAttribute('aria-disabled', etat === 'futur');
      bouton.setAttribute(
        'aria-label',
        `${date(n)}${etat === 'futur' ? ', pas encore ouverte' : etat === 'aujourdhui' ? ', aujourd’hui' : ''}`,
      );
    }

    const statut = $('[data-statut]');
    statut.textContent = courant === 0 ? TEXTES.avant : courant > NB_PORTES ? TEXTES.apres : '';
    statut.hidden = !statut.textContent;
    $('[data-cta-texte]').textContent = ouvrable(courant) && courant > 0 ? TEXTES.boutonJour(courant) : TEXTES.boutonVoir;

    const test = jourDeTest();
    const bandeau = $('[data-test]');
    bandeau.hidden = test === null;
    if (test !== null) bandeau.textContent = TEXTES.test(test);
  }

  function remplirCarte(n) {
    const jour = jours[n] || {};
    const lien = lienSur(jour.lien);
    const exemple = !lien && jourDeTest() !== null;
    const texte = $('[data-carte-texte]');
    const bouton = $('[data-carte-lien]');

    $('[data-carte-date]').textContent = date(n);
    $('[data-carte-titre]').textContent =
      jour.titre || (lien ? TEXTES.titreParDefaut : exemple ? TEXTES.exempleTitre : TEXTES.bientotTitre);
    texte.textContent = jour.texte || (lien ? '' : exemple ? TEXTES.exempleTexte : TEXTES.bientotTexte);
    texte.hidden = !texte.textContent;
    bouton.hidden = !lien && !exemple;
    if (lien) bouton.href = lien;
    else bouton.removeAttribute('href');
    // An email link opens the mail app: a new tab would stay empty.
    if (lien.startsWith('mailto:')) bouton.removeAttribute('target');
    else bouton.target = '_blank';
  }

  function ouvrir(bouton, n) {
    const deja = bouton.parentElement.classList.contains('ouverte');
    bouton.parentElement.classList.add('ouverte');
    remplirCarte(n);
    // Let the door swing open, and give a moment to see what's inside, before the card shows.
    setTimeout(() => carte.open || carte.showModal(), deja || reduit ? 0 : 1850);
  }

  let minuterie;
  function dire(texte) {
    message.textContent = texte;
    message.classList.add('visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => message.classList.remove('visible'), 3200);
  }

  function refuser(bouton, n) {
    const li = bouton.parentElement;
    li.classList.remove('non');
    void li.offsetWidth; // restarts the shake
    li.classList.add('non');
    dire(TEXTES.patience(n));
  }

  liste.addEventListener('click', (e) => {
    const bouton = e.target.closest('button[data-jour]');
    if (!bouton) return;
    const n = Number(bouton.dataset.jour);
    if (ouvrable(n)) ouvrir(bouton, n);
    else refuser(bouton, n);
  });

  cta.addEventListener('click', (e) => {
    if (!(courant > 0 && ouvrable(courant))) return; // plain link down to the calendar
    e.preventDefault();
    const bouton = liste.querySelector(`[data-jour="${courant}"]`);
    bouton.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'center' });
    bouton.focus({ preventScroll: true });
    setTimeout(() => ouvrir(bouton, courant), reduit ? 0 : 600);
  });

  // Closes on the × button and on a click outside the card.
  $('[data-fermer]').addEventListener('click', () => carte.close());
  carte.addEventListener('click', (e) => {
    if (e.target === carte) carte.close();
  });

  construire();
  mettreAJour();
  // If the page stays open past midnight, the next door unlocks without a reload.
  setInterval(mettreAJour, 60_000);
  document.addEventListener('visibilitychange', () => document.hidden || mettreAJour());
})();
