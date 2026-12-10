const s = require('../../build/shared-photos');

const wash = 'Remove the tubes from the hot plate and **wash three times** with Milli-Q H~2~O (see **Rinse notes**).';

module.exports = {
  slug: 'babab-wood-cellulose',
  title: 'Cellulose Extraction from Wood (BABAB)',
  shortTitle: 'BABAB cellulose extraction from wood',
  subtitle: 'Base–acid–base–acid–bleach pretreatment for ^14^C analysis',
  protocol: 'BABAB',
  version: '2.0',
  date: '16 February 2026',
  authors: [{ name: 'Vanover, Gabriella' }, { name: 'Harrel, Shannon' }, { name: 'Wood, Chris', email: 'ctwood@arizona.edu' }],
  appliesTo: 'Tree rings and other wood samples',
  history: [
    ['2.0', '16 February 2026', 'Current method.'],
    ['2.0', '10 December 2026', 'Reformatted to the TIME Lab protocol template. General safety points added to match the other protocols; wording, units and step references tidied.'],
  ],
  sections: [
    { heading: 'Summary', blocks: [
      { p: 'Working procedure for extracting clean cellulose from wood samples for radiocarbon (^14^C) analysis in the TIME Lab. This general procedure is for typical tree-ring and other wood samples.' },
    ] },
    { heading: 'Safety and waste', blocks: [
      { bullets: [
        'All general lab safety considerations apply.',
        'Always wear a laboratory coat during the extraction process.',
        'Always wear clean disposable gloves when handling samples.',
        'Do all bleach steps in the fume hood: the chlorine vapors released are toxic if inhaled.',
        'Dispose of all chemicals used in BABAB (acid, base and bleach) in the correct liquid waste containers in the TIME Prep Laboratory (Room 246). No chemical may be poured into the sink or any other drain.',
        'During rinsing, washing and decanting, collect waste in a large beaker and empty it into the appropriate container afterwards. Take care not to lose track of chemical waste between steps.',
        'The final waste containers are labeled with tags and colored tape that match the labels on the chemical dispensers. You must know where the waste containers are and how to use them before working in the TIME Prep Lab or on BABAB.',
      ] },
      { warn: '**Do not mix waste from acid (HCl), base (NaOH) or bleach (NaClO~2~) at any time.**' },
    ] },
    { heading: 'Before you start', blocks: [
      { steps: [
        'Cut the samples into long, thin pieces, roughly 50 mg per sample.',
        'Prepare at least 2 reference materials (for example, 1515) and 2 blanks (for example, Kauri-BL) for each batch.',
        'Create a barcode label for each sample using CHAMELEON (see the “Label Printing” protocol for detailed instructions).',
        'Depending on the characteristics of the samples (size, fragility, species), the protocol can be adjusted in time, reagent concentration, temperature and number of rinses.',
        'Take care to avoid any possible contamination at every step of the extraction. Make notes and tell TIME Lab staff if contamination occurs.',
      ] },
    ] },
    { heading: 'Materials', blocks: [
      { table: { head: ['Tools', 'Equipment', 'Disposables'], widths: [3120, 3120, 3120], rows: [
        ['Test tubes with caps', 'Drying oven', 'Disposable gloves'],
        ['Test tube rack', 'Hot plate', '1 mL disposable pipettes'],
        ['Tweezers', 'Milli-Q ultrapure H~2~O dispenser', '200 µL pipettes (if needed)'],
        ['', 'Freezer', 'Aluminum foil'],
        ['', 'Labconco freeze dryer', ''],
        ['', 'Fume hood', ''],
      ] } },
      s.toolPhotos,
      s.equipmentPhotos,
    ] },
    { heading: 'Solutions', blocks: [
      { table: { head: ['Solution', 'Preparation'], widths: [2400, 6960], rows: [
        ['NaOH 1 M', '40 g NaOH pieces in 1000 mL Milli-Q H~2~O'],
        ['HCl 1 M', '100 mL HCl 32% in 1000 mL Milli-Q H~2~O'],
        ['NaClO~2~ 5%', '50 g in 1000 mL Milli-Q H~2~O'],
      ] } },
      s.solutionPhotos,
    ] },
    { heading: 'Procedure', blocks: [
      { h2: 'Loading samples' },
      { steps: [
        'Print labels and put them on clean, empty test tubes (follow the label printing protocol).',
        { t: 'Place roughly **50 mg of each wood sample** in its labeled test tube. If there is any confusion over which sample is which, the sample can no longer be used.', sub: [
          'Prepare a workstation with a clean sheet of foil. Work over the foil while unpacking, to avoid losing or contaminating sample material.',
          'Check that the sample number matches the printed label on the tube. Unpack the sample and use clean tweezers to place it in the tube. Collect every piece of sample material before discarding the wrapping.',
          'Repeat step 2b for each sample, cleaning the tweezers between samples. If some sample material falls on the foil and the foil has not been contaminated by other samples, you may add it to the tube. If there is any risk of contamination, discard those pieces.',
          'If the whole sample has been contaminated in any way, place it in the tube, make a note in CHAMELEON and tell TIME Lab staff.',
        ] },
      ] },

      { h2: 'Rinse notes (apply to every chemical and rinse step)' },
      { steps: [
        { t: 'For “normal” wood samples with plenty of material, **shake the tube gently after adding a chemical or rinse**, so the chemical reaches every piece of sample and the previous chemical or rinse is washed from the walls and cap.', sub: [
          '**If the sample is small**, heavily splintered or fibrous, or likely to dissolve (from observation or experience with the sample type), a very gentle movement to coat all sides may be better. Alternatively, use the pipette to agitate the sample gently with air bubbles so the wash is thorough.',
          'After shaking or agitating, check that no pieces of sample have moved high on the walls of the tube or into the cap before removing the cap. Shake or rinse pieces down as needed.',
        ] },
        '**Every step needs at least three rinses with H~2~O** before the next chemical is added.',
        'The pipette used for a sample’s first rinse may be reused for the same sample throughout BABAB, as long as there is no cross-contamination. If the pipette is contaminated, or you are unsure at any stage, discard it and use a new, clean one.',
        'For the first rinse, remove the liquid with a clean pipette and add approximately 5 mL H~2~O from a carboy dispenser valve or a beaker. Recap the tube, shake or agitate it (rinse note 1) and let the sample sit in the H~2~O while you continue with the next sample. The longer soak gives a more thorough wash.',
        'If the water is not clean and clear after the third rinse, do a fourth: add approximately 5 mL H~2~O and decant. **Repeat with more rinses as needed until the water is clear.**',
      ] },

      { h2: 'Step 1: Base (**B**-abab) — base and rinse' },
      { purpose: 'To open up the wood structure.' },
      { steps: [
        { t: 'Using the NaOH dispenser, add 5 mL of 1 M NaOH to each labeled tube (with the sample inside; see **Rinse notes**).', sub: [
          'Place in the drying oven at 60 °C overnight or over a weekend. This step can be done the day(s) before the other extraction steps.',
        ] },
        'After the overnight base step, **wash all samples three times** with Milli-Q H~2~O (see **Rinse notes**).',
      ] },

      { h2: 'Step 2: Acid (b-**A**-bab) — acid and rinse' },
      { purpose: 'To remove carbonates.' },
      { steps: [
        { t: 'Add 5 mL of 1 M HCl to each tube from the HCl dispenser.', sub: ['Leave for **30 minutes on the hot plate** at 70 °C.'] },
        wash,
      ] },

      { h2: 'Step 3: Base (ba-**B**-ab) — base and rinse' },
      { purpose: 'To remove humic acids and other organic compounds.' },
      { steps: [
        { t: 'Add 5 mL of 1 M NaOH to each tube.', sub: ['Leave for **2 hours on the hot plate** at 70 °C.'] },
        { t: wash, warn: 'On the third rinse of this step it is especially important that **all base is rinsed out** before moving on: residual base can cause modern CO~2~ to be absorbed by the sample.' },
        'Once all tubes are done, move on to step 4.',
      ] },

      { h2: 'Step 4: Acid (bab-**A**-b) — acid and decant' },
      { purpose: 'To remove base and any remaining contaminants.' },
      { steps: [
        { t: 'Add 5 mL of 1 M HCl to each tube.', sub: ['Decant after about 15 minutes (no rinses needed) and go straight on to step 5.'] },
      ] },

      { h2: 'Step 5: Bleach (baba-**B**) — bleach and final rinse' },
      { purpose: 'To produce alpha cellulose.' },
      { warn: 'Do every bleach step in the fume hood. The chlorine vapors released are toxic if inhaled.' },
      { steps: [
        { t: 'Add 5 mL of 5% NaClO~2~. The bleach step needs 200 µL of 1 M HCl, which normally comes from the HCl left over from step 4. Add 200 µL of 1 M HCl only if the sample was rinsed or stored in H~2~O after step 4.', sub: [
          'When the solution turns yellow, place the tubes on the hot plate at 70 °C for 2 hours.',
        ] },
        'Remove the tubes from the hot plate, open them **(in the fume hood only: chlorine vapors)**, decant, and **wash at least three times with H~2~O in the fume hood** (see **Rinse notes**).',
      ] },

      { h2: 'Step 6: Freezing' },
      { steps: ['Place the tubes in the freezer for at least 2 hours, until the remaining H~2~O is completely frozen.'] },

      { h2: 'Step 7: Freeze drying' },
      { steps: [
        { t: 'Remove the samples from the freezer and place them in the freeze dryer:', sub: [
          'Loosen the caps of the tubes slightly for ventilation, but keep them on the tube threads: loose enough to let air through, not so loose that they can be pulled off.',
          'Remove the plastic casing of the freeze dryer and place the tray of tubes on the rack.',
          'Replace the plastic casing and close the vent valve on the casing (it is closed when the black handle is horizontal).',
          'On the freeze dryer screen, push **AUTO**, then **START**. Wait until the temperature has dropped to −40 °C to check that the vacuum pump turns on.',
          'Leave the samples in the freeze dryer overnight (see Figure 1).',
        ] },
      ] },
      { photos: ['freeze-dryer-running.jpg'], height: 2.6, caption: 'Figure 1. Freeze dryer running correctly: the collector is below −40 °C and the vacuum is on.' },

      { h2: 'Step 8: Finishing — removing samples, defrosting and cleaning' },
      { steps: [
        { t: 'Turn off the freeze dryer and remove the samples:', sub: [
          'Press **COLLECTOR** on the screen, then **STOP**.',
          'Press **VACUUM** on the screen, then **STOP**.',
          'Open the vent at the top of the freeze dryer by turning the black handle vertical.',
          'Once the air pressure has equalized, remove the plastic cover.',
          'Remove the tubes and rack. Tighten the caps of the tubes before going on.',
          'Press **COLLECTOR** on the screen, then **DEFROST**.',
          'Once defrosted, attach the drainage tube to the side of the freeze dryer to drain any excess liquid. Wipe up any liquid left below the heating coils with a paper towel **(be careful: the coils may be hot)**.',
          'Replace the plastic cover on the freeze dryer and take the tubes to be stored or weighed (see the weighing protocols for the next preparation steps).',
        ] },
      ] },
    ] },
  ],
};
