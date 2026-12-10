module.exports = {
  slug: 'collagen-bone-manual',
  title: 'Collagen Extraction from Bone (Manual Method)',
  shortTitle: 'Collagen extraction from bone (manual)',
  subtitle: 'Preparing bone samples for ^14^C analysis by hand',
  protocol: 'ABA collagen extraction, manual',
  version: '1.0',
  date: '19 October 2026',
  authors: [{ name: 'Vanover, Gabriella', email: 'gabriellavanover@arizona.edu' }],
  basedOn: 'Mauldin et al. (2013), doi:10.1016/j.jas.2012.09.032',
  appliesTo: 'Bone',
  history: [
    ['1.0', '19 October 2026', 'First version.'],
    ['1.0', '10 December 2026', 'Reformatted to the TIME Lab protocol template; wording, units and step references tidied.'],
  ],
  sections: [
    { heading: 'Summary', blocks: [
      { p: 'Working procedure for extracting collagen from bone samples by hand for radiocarbon (^14^C) analysis in the TIME Lab, using an acid–base–acid extraction in scintillation vials and test tubes. For extraction on the automated bone line, see *Collagen Extraction from Bone (Automated Bone Line)*.' },
    ] },
    { heading: 'Safety and waste', blocks: [
      { bullets: [
        'All general lab safety considerations apply.',
        'Always wear a laboratory coat and safety glasses during the collagen extraction process.',
        'Always wear clean disposable gloves when handling bone samples.',
        'Always wear a dust mask when grinding bone samples.',
        'Make all acid and base solutions from concentrated solutions in a fume hood.',
        'Dispose of wastewater in one of the liquid waste containers.',
      ] },
    ] },
    { heading: 'Procedure at a glance', blocks: [
      { steps: [
        'Crush and sieve the samples.',
        'Sonicate in DI water rinses until the water is clear. Dry at low heat.',
        'Do the acid–base–acid extraction, then place on the hot plate for 20 hours.',
        'Filter the extracted collagen from the bone fragments.',
        'Freeze overnight, then freeze dry over the weekend.',
      ] },
    ] },
    { heading: 'Materials', blocks: [
      { table: { head: ['Tools', 'Equipment', 'Disposables'], widths: [3120, 3120, 3120], rows: [
        ['100 mL beakers', 'Microbalance', 'Aluminum foil'],
        ['Sieves (0.5–1.0 mm)', 'Ultrasonicator', 'Glass pipettes'],
        ['Milli-Q water system', 'Biopulverizer', 'Weighing trays'],
        ['Test tube rack', 'Drying oven', 'Borosilicate culture tubes'],
        ['Test tube block', 'Freezer', 'AUTOVIAL syringes'],
        ['Angled scintillation vial rack', 'Freeze dryer', 'Scintillation vials'],
      ] } },
    ] },
    { heading: 'Solutions', blocks: [
      { table: { head: ['Solution', 'Used in'], widths: [2400, 6960], rows: [
        ['HCl 0.5 M', 'Extracting, steps 2 and 6'],
        ['NaOH 0.1 M', 'Extracting, step 4'],
        ['HCl 0.001 M', 'Extracting, step 7'],
      ] } },
    ] },
    { heading: 'Procedure', blocks: [
      { h2: 'Grinding' },
      { steps: [
        'Prepare a workstation with a clean surface of aluminum foil on top of 4–5 spill kit pads. Gather a clean set of sieves, a hammer and the biopulverizer. Make a tray of aluminum foil to catch sample residue.',
        { t: 'Record the weight of each sample before crushing.', sub: [
          'Tare a disposable weighing tray. Add the sample to the tray and weigh it. Note the weight in milligrams (for example, 1.7 g = 1700 mg).',
        ] },
        { t: 'Place the sample in the bottom (catching) part of the biopulverizer and replace the top (crushing) part. Strike the top firmly with the hammer 3–5 times, until the sample begins to flake into pieces between 0.5 mm and 1.0 mm.', sub: [
          'Check the sample often to avoid crushing the bone to powder.',
          'Pour the sample into the sieves and tap gently to let smaller pieces fall through.',
          'Repeat until the whole sample has been crushed.',
        ] },
        'Record the weight of the crushed sample (see step 2a). Place the sample in a labeled beaker.',
      ] },

      { h2: 'Cleaning' },
      { steps: [
        'Add DI water to each beaker until the sample is fully submerged. Cover with aluminum foil.',
        { t: 'Place the beakers in the ultrasonicator and sonicate on “low” for 15 minutes at no higher than 27 °C.', sub: [
          'Add ice packs or ice cubes to the ultrasonicator to keep the water cool.',
          'If the temperature in the basin rises above 27 °C, replace the water in the bath with fresh DI water. Let the machine cool to 27 °C or less before continuing.',
        ] },
        { t: 'Remove the beakers from the ultrasonicator and dispose of the wastewater. Add more DI water and rinse three times, removing the wastewater with a glass pipette.', sub: [
          'Dispose of wastewater in one of the liquid waste containers.',
        ] },
        'Repeat steps 1–3 until the wastewater is clear after sonication. Remove all water from the beaker.',
        'Place each beaker, loosely covered, in the drying oven at no higher than 50 °C. Leave overnight or until the bone is completely dry.',
      ] },

      { h2: 'Extracting' },
      { steps: [
        'Transfer the dried samples into labeled scintillation vials.',
        'Add 5 mL of 0.5 M HCl, or enough to submerge the sample fully. Leave for 30 hours at 4 °C.',
        'Rinse the sample three times with DI water.',
        'Add 5 mL of 0.1 M NaOH, or enough to submerge the sample fully. Leave for 45 minutes at room temperature.',
        'Rinse the sample three times with DI water.',
        'Add 5 mL of 0.5 M HCl, or enough to submerge the sample fully. Leave for 18 hours in the refrigerator.',
        { t: 'Without rinsing or exposing the sample to air, replace the 0.5 M HCl with 5 mL of 0.001 M HCl:', sub: [
          'To remove the 0.5 M HCl without exposing the sample to air, add DI water to dilute the solution, then remove as much liquid as you can without exposing the sample. Repeat until the solution has been weakened enough (roughly 5–6 rounds).',
          'Remove as much liquid as possible and replace it with the 0.001 M HCl.',
        ] },
        { t: 'Transfer the samples into labeled test tubes using glass funnels. Keep the scintillation vials: the samples go back into them later.', sub: [
          'Make sure every sample fragment is transferred, using DI water to loosen or move any stuck pieces.',
          'To clean the scintillation vials for reuse, add DI water, shake vigorously and dispose of the wastewater. Spray the glass thoroughly with ethanol and blow the vial dry with the compressed air line. Let the vial dry thoroughly overnight.',
        ] },
        'Place the tubes on the hot plate for 20 hours at 70 °C.',
      ] },

      { h2: 'Gelatinizing' },
      { steps: [
        'Remove the samples from the hot plate and let them cool.',
        { t: 'Prepare a tray with aluminum foil, AUTOVIAL syringes and scintillation vials for filtering.', sub: [
          'Rinse both parts of each syringe in DI water three times.',
          'Work on one sample at a time to avoid contamination.',
        ] },
        'Uncap one vial and place it on the tray. Cover the opening of the vial with the base of the syringe.',
        { t: 'Hold the syringe securely over the vial and carefully pour the contents of the tube into the syringe.', sub: [
          'Make sure all the material in the tube goes in. Use a clean metal spoon to transfer any remaining flakes to the syringe.',
          { t: 'Place the plunger on the syringe and push down to filter the contents into the scintillation vial.', sub: [
            'Push carefully to avoid damaging the vial. The plunger clicks into place with a firm push.',
            'The vial should contain only liquid after filtering.',
          ] },
        ] },
        'Repeat steps 3–4 until all samples have been filtered.',
        { t: 'Using the angled scintillation vial rack, place the samples in the freezer overnight or until completely frozen.', sub: [
          'Samples must be frozen at an angle so the liquid does not expand and crack the vial.',
        ] },
        'Once the samples are fully frozen, loosen the caps and place them in the freeze dryer on the angled rack for at least 48 hours, or until completely dry.',
        'When freeze drying is finished, remove the samples from the freeze dryer and tighten the caps.',
      ] },
    ] },
  ],
};
