// Collectible postcards and the thirty-month line.
export const POSTCARDS = [
  ['Montréal', "C'est le fun !", "It's fun! Pure Québec.", 'city', 0.72, 11, { k: 'dome', x: 0.62, s: 0.4 }], ['Québec', 'Il fait frette !', "It's freezing! Colder than \"froid\".", 'river', 0.1, 5, { k: 'chateau', x: 0.55, s: 0.46 }],
  ['Paris', 'Ça marche.', 'OK, works for me.', 'city', 0.77, 21, { k: 'eiffel', x: 0.6, s: 0.62 }, 0], ['Laurentides', "Attache ta tuque !", 'Hold on to your hat! (Québec)', 'alps', 0.4, 3, null],
  ['Gaspé', 'Pas pire !', 'Not bad at all! (Québec)', 'coast', 0.2, 9, { k: 'phare', x: 0.66, s: 0.5 }, 0], ['Lyon', "J'ai un petit creux.", "I'm a bit hungry.", 'river', 0.8, 13, { k: 'eglise', x: 0.4, s: 0.38 }, 0],
  ['Marseille', 'Tranquille.', "All good, relax.", 'south', 0.5, 17, { k: 'eglise', x: 0.7, s: 0.34 }, 0], ['Genève', 'Ça joue.', 'That works. (Switzerland)', 'alps', 0.62, 8, null],
  ['Bruxelles', 'Non, peut-être !', 'Of course! Belgian irony at its best.', 'market', 0.9, 4, { k: 'tour', x: 0.5, s: 0.5 }, 0], ['Dakar', 'On est ensemble.', "We're in this together. (West Africa)", 'south', 0.78, 15, { k: 'palmes', x: 0.68, s: 0.42 }, 0],
  ['Abidjan', "Y a pas drap !", 'No worries! (Côte d\'Ivoire)', 'south', 0.95, 19, { k: 'palmes', x: 0.3, s: 0.36 }, 0], ['Nice', 'Un coup de foudre.', 'Love at first sight. Literally a lightning strike.', 'south', 0.3, 23, { k: 'palmes', x: 0.75, s: 0.4 }, 0],
  ['Old bridge', 'Petit à petit, l\'oiseau fait son nid.', 'Little by little, the bird builds its nest.', 'river', 0.7, 27, { k: 'pont', x: 0.5, s: 0.36 }, 0], ['Tadoussac', 'Être aux oiseaux.', 'To be thrilled. (Québec)', 'coast', 0.86, 31, { k: 'phare', x: 0.32, s: 0.42 }],
  ['Paris, midnight', 'Bof.', 'Meh. The most French word there is.', 'city', 0.98, 35, { k: 'eiffel', x: 0.44, s: 0.62 }, 0], ['Montréal, dawn', "On lâche pas la patate !", "Don't give up! (Québec)", 'river', 0.03, 39, { k: 'pont', x: 0.5, s: 0.4 }]
].map((p, i) => ({ id: i, place: p[0], fr: p[1], en: p[2], theme: p[3], time: p[4], seed: p[5], mark: p[6], snow: p[7] !== 0 }));
export const SEASONS = [
  ['Montréal', 'Months 1–3', 'Meet, order, shop, take a first simple call'], ['Québec', 'Months 4–6', 'Daily life, home and health'], ['Paris', 'Months 7–9', 'Travel, and telling what happened'], ['Lyon', 'Months 10–12', 'Food, work and small talk that lasts'],
  ['Marseille', 'Months 13–15', 'Stories, feelings, fast street French'], ['Genève', 'Months 16–18', 'Phone calls: dates, amounts, addresses'], ['Bruxelles', 'Months 19–21', 'Opinions, agreeing and disagreeing'], ['Dakar', 'Months 22–24', 'Solving problems, staying calm'],
  ['Abidjan', 'Months 25–27', 'Full customer-service calls'], ['Montréal, again', 'Months 28–30', 'Interviews and the "yes, I\'m bilingual" test']
];
export const UNIT_THEME = ['city', 'park', 'market', 'park', 'city', 'river', 'market', 'alps', 'city', 'field', 'coast', 'city'];
export const UNIT_MARK = [{ k: 'dome', x: 0.7, s: 0.3 }, { k: 'eglise', x: 0.72, s: 0.27 }, null, null, { k: 'eglise', x: 0.66, s: 0.34 }, { k: 'pont', x: 0.6, s: 0.34 }, { k: 'dome', x: 0.7, s: 0.3 }, null, { k: 'tour', x: 0.7, s: 0.36 }, null, { k: 'phare', x: 0.72, s: 0.4 }, { k: 'dome', x: 0.7, s: 0.32 }];
