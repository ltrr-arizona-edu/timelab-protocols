const s = require('../../build/shared-photos');

const rinseRef = 'Rinse three times with Milli-Q H~2~O (see **Rinsing**).';

module.exports = {
  slug: 'aba-charcoal-textiles',
  title: 'Acid–Base–Acid (ABA) Pretreatment of Charcoal and Textiles',
  shortTitle: 'ABA pretreatment of charcoal and textiles',
  subtitle: 'Preparing charcoal, textile and other plant material for ^14^C analysis',
  protocol: 'ABA (test tubes)',
  version: '1.0',
  date: '12 February 2026',
  authors: [{ name: 'Vanover, Gabriella', email: 'gabriellavanover@arizona.edu' }],
  appliesTo: 'Charcoal, textiles and other plant material',
  history: [
    ['1.0', '12 February 2026', 'First version.'],
    ['1.0', '10 December 2026', 'Reformatted to the TIME Lab protocol template. Repeated rinse instructions combined into one Rinsing section; wording, units and step references tidied.'],
  ],
  sections: [
    { heading: 'Summary', blocks: [
      { p: 'Working procedure for extracting clean charcoal and textile fibres from charcoal and plant material samples for radiocarbon (^14^C) analysis in the TIME Lab. This general procedure is for typical charcoal, textile and other plant material samples.' },
    ] },
    { heading: 'Safety and waste', blocks: [
      { bullets: [
        'All general lab safety considerations apply.',
        'Always wear a laboratory coat during the extraction process.',
        'Always wear clean disposable gloves when handling samples.',
        'Always make acid and base solutions in a fume hood.',
      ] },
    ] },
    { heading: 'Procedure at a glance', blocks: [
      { steps: [
        'Add samples to labeled tubes.',
        'Add 5 mL of 1 M HCl. Place on the hot plate for 20 minutes at 75 °C. Decant and rinse three times with Milli-Q H~2~O.',
        'Add 5 mL of 0.2 M NaOH. Place on the hot plate for 20 minutes at 75 °C. Decant and rinse three times with Milli-Q H~2~O.',
        'Add 5 mL of 1 M HCl. Place on the hot plate for 1 hour at 75 °C. Decant and rinse three times with Milli-Q H~2~O, then decant all liquid.',
        'Freeze for 2 hours, then freeze dry overnight.',
      ] },
    ] },
    { heading: 'Materials', blocks: [
      { table: { head: ['Tools', 'Equipment', 'Disposables'], widths: [3120, 3120, 3120], rows: [
        ['Test tubes with caps', 'Drying oven', 'Disposable gloves'],
        ['Test tube rack', 'Hot plate', 'Aluminum foil'],
        ['', 'Milli-Q ultrapure H~2~O dispenser', 'Disposable pipettes'],
        ['', 'Freezer', 'Glass pipettes (for very fragile samples)'],
        ['', 'Labconco freeze dryer', ''],
      ] } },
      s.toolPhotos,
      s.equipmentPhotos,
    ] },
    { heading: 'Solutions', blocks: [
      { table: { head: ['Solution', 'Preparation'], widths: [2400, 6960], rows: [
        ['HCl 1 M', '100 mL HCl 32% in 1000 mL Milli-Q H~2~O'],
        ['NaOH 1 M (stock)', '40 g NaOH pieces in 1000 mL Milli-Q H~2~O'],
        ['NaOH 0.2 M', 'Made separately for this procedure. **Do not** use the 1 M stock directly.'],
      ] } },
      { photos: ['dispenser-naoh-1m.jpg', 'dispenser-hcl-1m.jpg'], height: 1.8, caption: 'Solution dispensers (left to right): NaOH 1 M, HCl 1 M' },
    ] },
    { heading: 'Procedure', blocks: [
      { h2: 'Before you start' },
      { steps: [
        { t: 'Print labels: use the computer in the TIME balance room to open CHAMELEON. See the “Label Printing” protocol for detailed instructions.' },
        { t: 'Place pieces of charcoal or textile in labeled test tubes. If there is any confusion over which sample is which, the sample can no longer be used.' },
        'Prepare charcoal blanks using SnowMastodon charcoal.',
        'Turn on the hot plate and set it to 75 °C.',
      ] },

      { h2: 'Rinsing' },
      { p: 'Each chemical step is followed by rinsing with Milli-Q H~2~O, working through the rack as follows.' },
      { note: 'Charcoal samples are generally more fragile than other samples. Rinse carefully to avoid losing sample, and avoid agitating delicate samples. Use glass pipettes for exceptionally fragile samples (for example, samples that have dissolved), and let dissolved samples settle before decanting a rinse.' },
      { steps: [
        'For the first rinse, remove the acid or base from a tube and add 5 mL H~2~O.',
        'Continue until every tube is clear of acid or base and H~2~O has been added.',
        'Go back to the first tube and decant the H~2~O (let fragile samples settle first).',
        'Add 5 mL H~2~O (let fragile samples settle).',
        'Decant the H~2~O.',
        'Repeat steps 3 to 5 for the remaining tubes, then go on to the next chemical step.',
      ] },

      { h2: 'Acid–base–acid' },
      { steps: [
        { t: 'Add 5 mL of 1 M HCl to each tube. Place on the hot plate for 20 minutes.' },
        rinseRef,
        { t: 'Add 5 mL of 0.2 M NaOH to each tube. Place on the hot plate for 20 minutes.',
          warn: 'Do not add NaOH from the premade 1 M bottle. A weaker 0.2 M solution must be made for this procedure.' },
        rinseRef,
        'Add 5 mL of 1 M HCl to each tube. Place on the hot plate for 1 hour.',
        rinseRef,
      ] },

      { h2: 'Freezing and freeze drying' },
      { steps: [
        'Place the tubes in the freezer for at least 2 hours.',
        { t: 'Remove the samples from the freezer and place them in the freeze dryer:', sub: [
          'Loosen the caps of the tubes slightly to allow ventilation.',
          'Remove the plastic casing of the freeze dryer and place the tray of tubes on the middle rack.',
          'Replace the plastic casing and lock the freeze dryer vent (turn the black handle horizontal to lock).',
          'On the screen, select **COLLECTOR**, then push **START**. Wait and watch the temperature drop to −40 °C.',
          { t: 'Once the temperature has reached −40 °C, select **VACUUM**, then push **START**.', sub: [
            'If water has collected in the vacuum pump, it will start with a loud whirring noise and spit out water. Wipe up any water that was expelled and wait until the noise stops before leaving. See staff if the noise lasts longer than 1 minute.',
          ] },
          'Leave the samples in the freeze dryer overnight.',
        ] },
      ] },

      { h2: 'Finishing: removing samples and defrosting' },
      { steps: [
        { t: 'Turn off the freeze dryer and remove the samples:', sub: [
          'Press **VACUUM** on the screen, then **STOP**.',
          'Press **COLLECTOR** on the screen, then **STOP**.',
          'Open the vent at the top of the freeze dryer by turning the black handle vertical.',
          'Once the air pressure has equalized, remove the plastic casing.',
          'Remove the tubes and rack.',
          { t: 'Press **COLLECTOR** on the screen, then **DEFROST**.', sub: [
            'Attach the rubber tube to the bottom-left spigot of the freeze dryer so liquid can drain from the machine. Hold a beaker under the tube to catch any drainage.',
          ] },
          'Once defrosted, clean out any liquid left below the heating coils in the dryer **(be careful: the coils may be hot)**.',
          'Replace the plastic casing and take the tubes to the balance room to be weighed.',
        ] },
      ] },
    ] },
  ],
};
