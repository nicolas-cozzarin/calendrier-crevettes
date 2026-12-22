/*
  The 24 doors of the calendar. This is the only file to edit when an action is ready.

  For each day:
    titre  short title on the card (optional)
    texte  one short sentence under the title (optional)
    lien   the action's address, starting with https://
           (or mailto: followed by an email address, to open a new email)

  A door without a link shows « Bientôt ». Each door opens on its own day (Paris time)
  and stays open after that. Keep the quotes, and the comma at the end of each line.

  Careful: the site is public, so a link written here can be read in the page's code
  before its day. Add each link when you're happy for it to be seen.
*/

const ANNEE = 2026;

const JOURS = {
  1: {
    titre: "Les Journées pour les crevettes",
    texte: "Inscris-toi à nos Journées pour les crevettes ce week-end et partage l’événement à tes proches pour sensibiliser le plus de personnes possible à la cause.",
    lien: "https://form.jotform.com/263221888078062",
  },
  2: {
    titre: "Commente les posts de Lidl sur Instagram",
    texte: "Laisse des commentaires sous les posts Instagram de Lidl pour demander la fin de la suffocation des crevettes.",
    lien: "https://app.activoice.org/campaigns/lidl-mettez-fin-a-lagonie-des-crevettes-interdisez-labattage-dans-leau-glacee?av_ref=958e48b753c785b2",
  },
  3: {
    titre: "Un avis sur Google",
    texte: "Laisse un avis négatif au siège de Lidl sur Google Review.",
    lien: "https://app.activoice.org/campaigns/lidl-doit-mettre-fin-a-lagonie-des-crevettes-laissez-un-avis-negatif-sur-google-review/",
  },
  4: {
    titre: "Le questionnaire de Lidl",
    texte: "Remplis le questionnaire de (in)satisfaction de Lidl et laisse un commentaire négatif pour faire entendre tes préoccupations pour les crevettes.",
    lien: "https://app.activoice.org/campaigns/99758806-c126-479e-b4fc-db5238159102?av_ref=958e48b753c785b3",
  },
  5: {
    titre: "Commente les posts de Lidl sur X",
    texte: "Laisse un commentaire sous les posts X de Lidl pour exprimer ton indignation face à la cruauté de l’abattage des crevettes vendues dans ses rayons.",
    lien: "https://app.activoice.org/campaigns/9520f315-3dd7-441d-a3cc-67d51ac8961e?av_ref=958e48b753c785b3",
  },
  6: {
    titre: "Partage le post explicatif de notre campagne",
    texte: "Partage en story ou republie le post explicatif de notre collectif et de notre campagne sur Instagram pour éduquer et sensibiliser ton entourage à la souffrance des crevettes.",
    lien: "https://www.instagram.com/p/DfsGvMdCsyF/?img_index=1",
  },
  7: {
    titre: "Des autocollants gratuits",
    texte: "Commande tes autocollants gratuits à placer sur les barquettes de crevettes Lidl et envoie-nous tes photos ou poste-les sur tes réseaux.",
    lien: "https://shrimphero.org/",
  },
  8: {
    titre: "Appelle le siège de Lidl",
    texte: "Appelle le siège de Lidl et demande-leur quand est-ce qu’ils vont s’engager contre l’asphyxie des crevettes.",
    lien: "https://app.activoice.org/campaigns/appelez-le-siege-de-lidl-pour-leur-demander-des-comptes?av_ref=958e48b753c785b3",
  },
  9: {
    titre: "Interpelle le directeur de Lidl sur son LinkedIn",
    texte: "Interpelle le directeur de Lidl France directement sur son dernier post LinkedIn et exige qu’il s’engage contre la souffrance des crevettes vendues dans ses magasins.",
    lien: "https://app.activoice.org/campaigns/interpellez-le-directeur-de-lidl-france-et-demandez-lui-la-fin-de-lasphyxie-des-crevettes/",
  },
  10: {
    titre: "Tague Lidl sur notre page Instagram",
    texte: "Tague @lidlfrance sous les posts de La Voix des Crevettes et demande-leur un engagement pour les crevettes. Reste simple, un « engagez-vous maintenant » ou un simple tag suffit.",
    lien: "https://www.instagram.com/lavoixdescrevettes/",
  },
  11: {
    titre: "Écris au service RSE de Lidl",
    texte: "Écris un mail au service Responsabilité Sociétale des Entreprises pour leur demander d’inclure les crevettes dans leur démarche « bien-être animal » et de s’engager contre leur abattage par suffocation.",
    lien: "https://app.activoice.org/campaigns/ecrivez-au-service-rse-responsabilite-societale-des-entreprises-de-lidl-et-exigez-la-fin-de-lasphyxie-des-crevettes/",
  },
  12: {
    titre: "Remplis le formulaire de contact de Lidl",
    texte: "Remplis le formulaire de contact de Lidl et demande un engagement pour les crevettes avec une échéance précise.",
    lien: "https://app.activoice.org/campaigns/interpellez-lidl-via-leur-formulaire-de-contact/",
  },
  13: {
    titre: "Évalue sur Google le magasin Lidl le plus proche de chez toi",
    texte: "Laisse une note et un commentaire négatif sur Google Maps au supermarché Lidl de ton coin.",
    lien: "https://app.activoice.org/campaigns/af0406dd-07f2-4dd0-9769-e31e4413624d/",
  },
  14: {
    titre: "Commente la vidéo YouTube de Lidl France",
    texte: "Laisse un commentaire sous la dernière vidéo YouTube de Lidl pour leur rappeler que les crevettes, elles, sont loin de célébrer les fêtes de fin d’année.",
    lien: "https://app.activoice.org/campaigns/commente-la-video-youtube-de-lidl?av_ref=958e48b753c785b3",
  },
  15: {
    titre: "Écris au service client de Lidl",
    texte: "Écris un mail au service client de Lidl pour faire part de ton indignation en tant que client.e.",
    lien: "https://app.activoice.org/campaigns/ecrivez-au-service-client-de-lidl-france?av_ref=958e48b753c785b3",
  },
  16: {
    titre: "Appelle un Lidl près de chez toi",
    texte: "Appelle un magasin Lidl proche de chez toi pour leur faire part de tes préoccupations concernant l’abattage des crevettes.",
    lien: "https://app.activoice.org/campaigns/appelez-le-lidl-le-plus-proche-de-chez-vous?av_ref=958e48b753c785b3",
  },
  17: {
    titre: "Commente la page Facebook de Lidl France",
    texte: "Laisse un commentaire sous n’importe quelle publication Facebook de Lidl France pour demander un engagement clair contre l’asphyxie des crevettes.",
    lien: "https://app.activoice.org/campaigns/commentez-la-page-facebook-de-lidl-france?av_ref=958e48b753c785b3",
  },
  18: {
    titre: "Écris à la plateforme « bien-être animal » de Lidl",
    texte: "Écris un mail à la plateforme « bien-être animal » de Lidl pour réclamer plus de cohérence dans leur démarche, et un engagement pour les crevettes.",
    lien: "https://app.activoice.org/campaigns/ecrivez-a-la-plateforme-bien-etre-animal-de-lidl-france-pour-leur-demander-dinclure-les-crevettes-dans-leur-demarche/",
  },
  19: {
    titre: "Commente la page LinkedIn de Lidl France et tague Noé de Paepe",
    texte: "Laisse un commentaire sous une publication LinkedIn de Lidl France et tague le chef de projet RSE Noé de Paepe pour que les crevettes soient incluses dans leur politique de bien-être animal.",
    lien: "https://app.activoice.org/campaigns/commentez-la-page-linkedin-de-lidl-france-et-taguez-noe-de-paepe/",
  },
  20: {
    titre: "Note l’application Lidl Plus",
    texte: "Note l’application de Lidl directement sur ton Apple ou Google store et laisse un avis visible pour leurs client.es.",
    lien: "https://app.activoice.org/campaigns/evaluez-lapplication-lidl-plus-pour-porter-la-question-des-crevettes-devant-les-clientes-de-lenseigne?av_ref=958e48b753c785b3",
  },
  21: {
    titre: "Écris au service presse de Lidl",
    texte: "Écris au service presse de Lidl en jouant les innocent.es : tu as entendu parler de la souffrance des crevettes d’élevage et tu te demandes ce qui est prévu chez Lidl…",
    lien: "https://app.activoice.org/campaigns/ecrivez-au-service-presse-de-lidl-france-pour-poser-des-questions?av_ref=958e48b753c785b3",
  },
  22: {
    titre: "Une recette de crevettes… sans crevettes",
    texte: "Réalise et partage cette recette de crevettes végétales. Parfait pour sensibiliser ton entourage pendant les fêtes : les crevettes sont nos amies, et on ne mange pas ses ami.es !",
    lien: "https://www.instagram.com/p/Dg4w7FRxvjH/",
  },
  23: {
    titre: "Activité créative pour les crevettes [PDF]",
    texte: "Place à un moment créatif pour se recentrer : apprends à dessiner une crevette vivante et/ou à la colorier. Document gratuit à télécharger et à partager, pour sensibiliser les petit.es comme les grand.es ! Envoie-nous les photos de tes créations sur Instagram !",
    lien: "https://calendrierdescrevettes.org/activite-creative-crevettes.pdf",
  },
  24: {
    titre: "Méditation animaliste et artistique",
    texte: "En exclusivité ce 24 décembre, on te propose une méditation animaliste centrée sur les crevettes, guidée par l’artiste peintresse engagée Willène Pilate. Merci pour ton engagement !",
    lien: "https://youtu.be/DagUVXT9tEA",
  },
};
