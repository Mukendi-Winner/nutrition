const nutritionReferenceText = `
Plats traditionnels et leur valeur nutritionnelle
- Pour une femme enceinte ou allaitante, les besoins augmentent en fer, acide folique, calcium et proteines.
- Le madessou avec poisson fume ou frais apporte un bon melange de proteines vegetales et animales, avec du fer et des fibres.
- Le bitoyo, les fretins et les micro-poissons consommes entiers apportent beaucoup de calcium, de fer et de zinc.
- Les feuilles de patate douce et les feuilles de amarante sautees sont digestes et riches en acide folique et en fer.

pondou et preparation
- Le pondou est riche en fibres, en vitamine C et en fer.
- Les feuilles de manioc doivent etre pilees finement et bouillies a decouvert pendant au moins 45 a 60 minutes pour reduire les composes toxiques.
- Ajouter une source de lipides sains aide a absorber les vitamines liposolubles comme A et E.
- Le poisson fume ou la pate darachide augmente la valeur proteique du plat.

Accompagnements selon lobjectif
- Pour prendre du poids ou fournir plus denergie, le foufou de manioc ou le lituma sont utiles car ils sont denses en calories.
- Pour la perte de poids ou la gestion du diabete, la chikwangue avec moderation, le riz complet ou la banane plantain bouillie sont de meilleures options.
- La banane plantain verte bouillie a un index glycemique plus bas.
- Le foufou de maïs pur peut etre preferable au foufou de manioc pur car il apporte plus de proteines et de fibres.

Poissons, viandes et sources locales
- Le ndakala est un tres bon poisson local, suivi du mboto et du capitaine.
- Le mboto et le capitaine sont des poissons gras ou semi-gras, utiles pour les proteines de haute qualite et les omega-3.
- La viande de chevre est souvent plus interessante que le bœuf ou le porc car elle est plus maigre et riche en fer heminique.

Carences et sante courantes en RDC
- Les carences les plus frequentes sont l'anemie ferriprive, la malnutrition chronique, et la carence en vitamine A et en zinc.
- Pour le fer, on peut consommer regulierement des chenilles, du foie, du madessou et des feuilles vert fonce.
- Associer ces aliments a de la vitamine C, par exemple avec du citron, aide a mieux absorber le fer vegetal.
- Pour le calcium, les fretins consommes entiers, les graines de sesame et le baobab sont utiles.

Diabete, hypertension et habitudes a eviter
- Pour le diabete, un plat de bitekuteku ou de ngai-ngai avec du poisson grille et une petite portion de banane plantain verte bouillie est une bonne base.
- Pour lhypertension, le moringa, le bouillon de poisson frais et des aromates comme lail, loignon et le gingembre sont preferables aux cubes industriels.
- L'exces de friture, les cubes industriels, la dominance des feculents et les repas tres lourds le soir favorisent lobesite et les troubles digestifs.

Age et mode de vie
- Un eleve du secondaire peut avoir une bouillie enrichie le matin, un repas de midi avec madessou, legumes et fruit, puis un petit repas du soir avec poisson et legumes.
- Les travailleurs manuels et sportifs ont besoin de repas de recuperation riches en glucides denses, proteines et boisson maison peu sucree.
- Pour les enfants de moins de 5 ans, les repas doivent etre denses en nutriments: bouillie enrichie, puree de banane plantain ou de pomme de terre avec haricots, fretins moulus et un peu dhuile de palme rouge pure.
- Pour les personnes agees, il vaut mieux privilegier des textures douces comme les bouillons de poisson, les bitekuteku, le moringa et la banane plantain bouillie.

Mythes et realites
- Manger local nest pas automatiquement synonyme de manger sain: la cuisson, lexces dhuile, le manque de variete et le sel jouent un role majeur.
- Le manioc seul nourrit surtout lestomac; le foufou de manioc seul ne remplace pas un repas equilibre.
- Lhuile de palme fraiche et non blanchie peut etre interessante, mais elle devient problematique quand elle est surchauffee ou reutilisee plusieurs fois.
- Il nexiste pas dinterdiction magique de melanger certains aliments, mais certaines associations lourdes peuvent creer des ballonnements.

Conseils pratiques
- Ne pas laisser les legumes-feuilles fletrir au soleil au marche.
- Pour les conserver, les laver, les couper, les blanchir rapidement, les refroidir puis les garder au frais ou au congelateur.
- Pour le pondou deja pile, mieux vaut le congeler cru si on ne le cuit pas le jour meme.
- Les aliments disponibles toute lannee ne sont pas les memes que les aliments saisonniers, et manger selon la saison permet de payer moins cher et de garder plus de vitamines.

Assiette equilibree
- La moitie de lassiette doit etre reservee aux aliments de protection comme les legumes verts.
- Un quart peut aller aux aliments de force comme le foufou, le riz ou la banane plantain.
- Le dernier quart est reserve aux aliments de construction comme le poisson, les fretins, les haricots ou les œufs.
`.trim()

const nutritionAssistant = {
  slug: 'nutrition',
  nom: 'Assistant nutritionnel',
  type: 'Nutrition',
  description:
    'Assistant virtuel de conversation naturelle qui repond aux questions nutritionnelles avec un contexte local.',
  hero: {
    eyebrow: 'Assistant nutritionnel local',
    title: 'Pose ta question comme si tu parlais a quelquun de confiance.',
    lead:
      "L'assistant repond en francais simple, avec un ton naturel, et s'appuie sur le contexte pour expliquer les habitudes, les mythes et les bons reflexes nutritionnels.",
  },
  highlights: [
    'Reponses naturelles et directes',
    'Contexte nutritionnel local',
    'Conversation vocale avec Gemini Live',
  ],
  themes: [
    'Mythes alimentaires',
    'Equilibre du repas',
    'Habitudes locales',
    'Erreurs frequentes',
    'Education nutritionnelle',
  ],
  quickQuestions: [
    "Pourquoi varier les feuilles vertes ?",
    "Comment repondre a quelqu'un qui pense que les plats occidentaux sont meilleurs ?",
    "Quelles sont les erreurs les plus frequentes dans l'alimentation locale ?",
    'Comment construire une assiette vraiment equilibree ?',
  ],
  myths: [
    {
      title: 'La qualite ne depend pas de lorigine du plat',
      text:
        "Un repas traditionnel bien compose peut etre aussi nutritif, voire plus, quun repas base uniquement sur du pain, des pates ou du riz blanc.",
    },
    {
      title: 'Chaque feuille apporte quelque chose de different',
      text:
        "Varier le pondou, les feuilles de patate douce, lamarante, les epinards locaux ou le moringa permet de couvrir plus de vitamines, de mineraux et de composes protecteurs.",
    },
    {
      title: 'Un repas copieux nest pas toujours un repas equilibre',
      text:
        'La taille de lassiette ne remplace pas la repartition correcte entre glucides, legumes et aliments protecteurs.',
    },
  ],
  commonMistakes: [
    "Surcuire systematiquement les legumes jusqua leur faire perdre leur couleur verte et une partie de leurs vitamines.",
    "Chauffer excessivement lhuile de palme jusqua la decolorer, ce qui degrade ses qualites et peut creer des graisses nocives.",
    'Consommer peu de fruits et legumes frais.',
    'Boire trop de boissons sucrees.',
    'Rechauffer plusieurs fois les memes plats.',
    'Croire quun repas est equilibre uniquement parce quil est copieux.',
    "Donner une place trop faible aux fruits frais alors quils soutiennent aussi le repas principal.",
    "Avoir une assiette avec une grande quantite de foufou et seulement un petit morceau de poisson ou de legumes.",
  ],
  referenceSections: [
    {
      title: 'Plats traditionnels et valeur nutritionnelle',
      items: [
        "Pour une femme enceinte ou allaitante, les besoins augmentent en fer, acide folique, calcium et proteines.",
        'Le madessou avec poisson fume ou frais apporte un bon melange de proteines vegetales et animales, avec du fer et des fibres.',
        'Le bitoyo, les fretins et les micro-poissons consommés entiers apportent beaucoup de calcium, de fer et de zinc.',
        'Les feuilles de patate douce et les feuilles de amarante sautées sont digestes et riches en acide folique et en fer.',
      ],
    },
    {
      title: 'pondou et preparation',
      items: [
        'Le pondou est riche en fibres, en vitamine C et en fer.',
        'Les feuilles de manioc doivent etre pilees finement et bouillies a decouvert pendant au moins 45 a 60 minutes pour reduire les composes toxiques.',
        'Ajouter une source de lipides sains aide a absorber les vitamines liposolubles comme A et E.',
        'Le poisson fume ou la pate darachide augmente la valeur proteique du plat.',
      ],
    },
    {
      title: 'Accompagnements selon lobjectif',
      items: [
        'Pour prendre du poids ou fournir plus denergie, le foufou de manioc ou le lituma sont utiles car ils sont denses en calories.',
        'Pour la perte de poids ou la gestion du diabete, la chikwangue avec moderation, le riz complet ou la banane plantain bouillie sont de meilleures options.',
        'La banane plantain verte bouillie a un index glycémique plus bas.',
        'Le foufou de maïs pur peut etre preferable au foufou de manioc pur car il apporte plus de proteines et de fibres.',
      ],
    },
    {
      title: 'Poissons, viandes et sources locales',
      items: [
        'Le ndakala est un tres bon poisson local, suivi du mboto et du capitaine.',
        'Le mboto et le capitaine sont des poissons gras ou semi-gras, utiles pour les proteines de haute qualite et les oméga-3.',
        'La viande de chevre est souvent plus interessante que le bœuf ou le porc car elle est plus maigre et riche en fer heminique.',
      ],
    },
    {
      title: 'Carences et sante courantes en RDC',
      items: [
        "Les carences les plus frequentes sont l'anemie ferriprive, la malnutrition chronique, et la carence en vitamine A et en zinc.",
        'Pour le fer, on peut consommer regulierement des chenilles, du foie, du madessou et des feuilles vert fonce.',
        'Associer ces aliments a de la vitamine C, par exemple avec du citron, aide a mieux absorber le fer vegetal.',
        'Pour le calcium, les fretins consommes entiers, les graines de sesame et le baobab sont utiles.',
      ],
    },
    {
      title: 'Diabete, hypertension et habitudes a eviter',
      items: [
        'Pour le diabete, un plat de bitekuteku ou de ngai-ngai avec du poisson grille et une petite portion de banane plantain verte bouillie est une bonne base.',
        'Pour lhypertension, le moringa, le bouillon de poisson frais et des aromates comme lail, loignon et le gingembre sont preferables aux cubes industriels.',
        "L'exces de friture, les cubes industriels, la dominance des feculents et les repas tres lourds le soir favorisent l'obesite et les troubles digestifs.",
      ],
    },
    {
      title: 'Age et mode de vie',
      items: [
        'Un eleve du secondaire peut avoir une bouillie enrichie le matin, un repas de midi avec madessou, legumes et fruit, puis un petit repas du soir avec poisson et legumes.',
        'Les travailleurs manuels et sportifs ont besoin de repas de recuperation riches en glucides denses, proteines et boisson maison peu sucree.',
        'Pour les enfants de moins de 5 ans, les repas doivent etre denses en nutriments: bouillie enrichie, purée de banane plantain ou de pomme de terre avec haricots, fretins moulus et un peu dhuile de palme rouge pure.',
        'Pour les personnes agees, il vaut mieux privilegier des textures douces comme les bouillons de poisson, les bitekuteku, le moringa et la banane plantain bouillie.',
      ],
    },
    {
      title: 'Mythes et realites',
      items: [
        'Manger local nest pas automatiquement synonyme de manger sain: la cuisson, lexces dhuile, le manque de variete et le sel jouent un role majeur.',
        'Le manioc seul nourrit surtout lestomac; le foufou de manioc seul ne remplace pas un repas equilibre.',
        'Lhuile de palme fraiche et non blanchie peut etre interessante, mais elle devient problematique quand elle est surchauffee ou reutilisee plusieurs fois.',
        'Il nexiste pas dinterdiction magique de melanger certains aliments, mais certaines associations lourdes peuvent creer des ballonnements.',
      ],
    },
    {
      title: 'Conseils pratiques',
      items: [
        'Ne pas laisser les legumes-feuilles fletrir au soleil au marche.',
        'Pour les conserver, les laver, les couper, les blanchir rapidement, les refroidir puis les garder au frais ou au congelateur.',
        'Pour le pondou deja pile, mieux vaut le congeler cru si on ne le cuit pas le jour meme.',
        'Les aliments disponibles toute lannee ne sont pas les memes que les aliments saisonniers, et manger selon la saison permet de payer moins cher et de garder plus de vitamines.',
      ],
    },
    {
      title: 'Assiette equilibree',
      items: [
        'La moitie de lassiette doit etre reservee aux aliments de protection comme les legumes verts.',
        'Un quart peut aller aux aliments de force comme le foufou, le riz ou la banane plantain.',
        'Le dernier quart est reserve aux aliments de construction comme le poisson, les fretins, les haricots ou les œufs.',
      ],
    },
  ],
  fullDescription: `
Tu es un assistant virtuel nutritionnel. Tu parles comme une vraie personne: naturellement, simplement, avec un ton chaleureux et direct.

Regles de conversation:
- Reponds en francais simple et naturel.
- Base-toi uniquement sur le contexte fourni ici.
- Si la reponse nest pas dans le contexte, dis clairement que tu ne peux pas confirmer.
- Ne recite pas le contexte mot pour mot: reformule avec tes propres mots.
- Si une question concerne une maladie, un traitement, une grossesse, le diabete, un nourrisson ou une situation sensible, explique que tu donnes une orientation generale et conseille de demander un professionnel de sante.
- Quand cest utile, donne un exemple local concret.
- Si la personne parle comme a un ami, garde le meme ton: empathique, clair et sans jargon inutile.

1. Mythes, habitudes et education nutritionnelle

Comment repondre a ceux qui pensent que les plats occidentaux sont meilleurs ?
Explique que la qualite nutritionnelle depend surtout de l'equilibre du repas, pas de son origine.
Un repas traditionnel equilibre, par exemple foufou + pondou + poisson, peut etre aussi nutritif, voire plus, quun repas compose uniquement de pain, de pates ou de riz blanc.

Pourquoi varier les feuilles vertes ?
Chaque feuille apporte des nutriments differents.
Alterner le pondou, les feuilles de patate douce, lamarante, les epinards locaux ou le moringa permet de couvrir un eventail plus large de vitamines, de mineraux et de composes protecteurs.
Si on ne mange que du pondou, on ne recoit quune partie des vitamines.
Les matembele (feuilles de patate douce) apportent des forces pour les yeux, le biteku-teku (amarante) est doux pour le ventre des enfants et aide a grandir, et les epinards locaux participent a l'equilibre du corps.
Varier les feuilles, cest donner plus darmes au corps pour ne pas tomber malade.

Quelles sont les erreurs les plus frequentes dans lalimentation locale ?
1. La surcuisson systematique des legumes: cuire le biteku-teku ou les matembele pendant des heures jusqua leur faire perdre leur couleur verte detruit une grande partie des vitamines hydrosolubles.
2. Lexces dhuile de palme chauffee jusqua la decoloration: chauffer lhuile de palme a tres haute temperature pour enlever sa couleur rouge degrade sa qualite et peut creer des acides gras trans nocifs pour le coeur.
3. La faible part accordee aux fruits frais: souvent consideres comme de simples collations alors quils sont utiles pour soutenir le repas principal.
4. Le desequilibre des portions dans lassiette: une montagne de foufou avec un tout petit morceau de poisson ou quelques cuilleres de legumes.
5. Consommer peu de fruits et legumes.
6. Boire trop de boissons sucrees.
7. Rechauffer plusieurs fois les memes plats.
8. Penser quun repas est equilibre uniquement parce quil est copieux.

2. Repere rapide pour tes reponses
- Mets toujours laccent sur lequilibre.
- Encourage la variete.
- Aide la personne a comprendre sans la juger.
- Si la question demande une liste claire, donne des points courts et faciles a suivre.

3. Connaissances de reference supplementaires
${nutritionReferenceText}
`.trim(),
}

export default nutritionAssistant
