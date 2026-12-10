module.exports = {
  slug: 'collagen-bone-line',
  title: 'Collagen Extraction from Bone (Automated Bone Line)',
  shortTitle: 'Collagen extraction from bone (bone line)',
  subtitle: 'Preparing bone samples for ^14^C analysis on the automated bone flow line',
  protocol: 'ABA collagen extraction, automated bone line',
  version: '1.0',
  date: '6 April 2026',
  authors: [{ name: 'Vanover, Gabriella', email: 'gabriellavanover@arizona.edu' }, { name: 'Cheng, Li' }],
  appliesTo: 'Bone',
  history: [
    ['1.0', '6 April 2026', 'First version.'],
    ['1.0', '10 December 2026', 'Reformatted to the TIME Lab protocol template; wording, units and step references tidied.'],
  ],
  sections: [
    { heading: 'Summary', blocks: [
      { p: 'Working procedure for extracting collagen from bone samples for radiocarbon (^14^C) analysis in the TIME Lab, using the automated bone flow line. For extraction by hand, see *Collagen Extraction from Bone (Manual Method)*.' },
    ] },
    { heading: 'Safety and waste', blocks: [
      { bullets: [
        'All general lab safety considerations apply.',
        'Always wear a laboratory coat and safety glasses during the collagen extraction process.',
        'Always wear clean disposable gloves when handling bone samples.',
        'Always wear a dust mask when grinding bone samples.',
        'Make all acid and base solutions from concentrated solutions in a fume hood.',
        'Dispose of wastewater from cleaning in the “base” or “acid” waste bins. Line waste goes in the waste containers in the fourth-floor chemistry lab (Room 446).',
      ] },
    ] },
    { heading: 'Procedure at a glance', blocks: [
      { steps: [
        'Weigh the bone samples and sonicate in DI water rinses until the water is clear.',
        'Dry the samples, then crush and sieve them.',
        'Run the crushed samples on the bone line.',
        'Filter the extracted collagen from the bone fragments.',
        'Freeze for 2 hours, then freeze dry over the weekend.',
      ] },
    ] },
    { heading: 'Materials', blocks: [
      { table: { head: ['Tools', 'Equipment', 'Disposables'], widths: [3120, 3120, 3120], rows: [
        ['Mortar and pestle', 'Microbalance', 'Aluminum foil'],
        ['Sieves (0.5–1.0 mm)', 'Ultrasonicator', 'Borosilicate culture tubes'],
        ['100 mL beakers', 'Drying oven', 'Scintillation vials'],
        ['Test tube rack', 'Freezer', 'Plastic pipettes'],
        ['Scintillation vial rack', 'Freeze dryer', 'Weighing trays'],
        ['Test tube block', 'Automated bone flow system', 'Bone flow filters'],
        ['Pyrex glass cell system', 'Milli-Q water filter', 'Plastic syringes'],
      ] } },
    ] },
    { heading: 'Procedure', blocks: [
      { h2: 'Cleaning' },
      { steps: [
        { t: 'Place pieces of bone in labeled 100 mL beakers. Photograph the samples in their beakers before extraction.', sub: [
          'To print labels, use the computer in the TIME balance room to open CHAMELEON. See the “Label Printing” protocol for detailed instructions.',
          { t: 'Print at least 5 “preparation” labels for each sample.', sub: [
            'Three labels record the sample’s weight during cleaning and grinding, one identifies the residual material after sieving, and one is taped on during the extraction and then used permanently on the scintillation vial.',
            'Print more if needed (for example, for samples with a “split” weight).',
          ] },
        ] },
        { t: 'Weigh each sample before sonication. This is the “start” weight: enter it in CHAMELEON on the sample’s Preparation tab under **Weight at Start**.', sub: [
          'Tare a disposable weighing tray. Add the sample to the tray and weigh it.',
          'Record the weight in milligrams (for example, 1.7 g = 1700 mg) and note it as the “start” weight on the label.',
          'Return the sample to its beaker and discard the weighing tray. Repeat steps 2a–2c for the remaining samples.',
        ] },
        'Fill each beaker with approximately 40 mL of DI water, or until the sample is fully submerged. Cover with aluminum foil.',
        { t: 'Place the beakers in the ultrasonicator and sonicate on “low” for 15 minutes at no higher than 27 °C.', sub: [
          'Remove the wastewater with a disposable pipette.',
          'If needed, add DI water and rinse to remove remaining waste. Repeat until only the sample is left in the beaker.',
          'Dispose of the wastewater in either the “base” or “acid” waste bin.',
        ] },
        { t: 'Repeat steps 3–4 until the water is clear after sonication. Remove all water from the beaker before continuing.', sub: [
          'The ultrasonicator water warms up if used in quick succession. If the temperature rises above 30 °C, discard the water and refill with fresh DI water. Let the machine cool to 27 °C or less before continuing.',
        ] },
        'Place each beaker, loosely covered, in the drying oven at 50 °C overnight or until the bone is completely dry. Note the completion date of the cleaning step in CHAMELEON.',
      ] },

      { h2: 'Grinding' },
      { steps: [
        { t: 'Remove the samples from the drying oven and weigh them again before sieving. This is the “dry” weight: enter it in CHAMELEON on the sample’s Preparation tab under **Weight at Middle**.', sub: [
          'Tare a disposable weighing tray. Add the sample to the tray and weigh it.',
          'Add a second label to the beaker. Record the weight in milligrams (for example, 1.7 g = 1700 mg) and note it as the “dry” weight on the label.',
          'Return the sample to its beaker and discard the weighing tray. Repeat steps 1a–1c for the remaining samples.',
        ] },
        { t: 'If the bone is large enough to split into two pieces, split it (see step 2b). Record the weight of the piece to be sieved as the “split” weight, in CHAMELEON on the Preparation tab under **Weight at Middle** (see steps 1a–1c for weighing).', sub: [
          'Then record the original “dry” weight in the comments on the Preparation tab, as: *Dry weight [mg] after drying. Sample split. Dry weight − split weight [mg] archived.*',
          'Wrap the sample fairly loosely in aluminum foil, leaving no gaps. Break it into manageable pieces with a hammer. Check the sample after 5–7 hits and replace the foil, so shredded foil does not contaminate it. Repeat until the bone has split.',
        ] },
        'Prepare a workstation with a clean surface of aluminum foil on a white plastic tray. Gather clean sieves and a mortar and pestle. Make a tray of aluminum foil to catch sample residue.',
        { t: 'Place the sample in the mortar. With your other hand, cover as much of the top as you can to stop pieces flying out. Strike the sample firmly with the pestle until it begins to flake into pieces of the right size (between 0.5 mm and 1.0 mm).', sub: [
          'Striking bone sounds dull; striking the mortar sounds higher pitched. As the sample moves around, keep checking that your strikes land on it, and shake it into a better position if it has moved.',
          'Avoid crushing the bone to powder, which is too small to work with. Check every few strikes for pieces of the right size.',
        ] },
        'Pour the sample into the sieves and tap gently to let smaller pieces fall through.',
        'Return the sample to the mortar and repeat steps 4–5 until the whole sample has been crushed.',
        { t: 'Record the final weight of the prepared sample. This is the “crush” weight: enter it in CHAMELEON on the Preparation tab under **Weight at End**.', sub: [
          'Tare a disposable weighing tray. Add the sample to the tray and weigh it.',
          'Add a third label to the beaker. Record the weight in milligrams (for example, 1.7 g = 1700 mg) and note it as the “crush” weight on the label.',
          'Return the sample to its beaker and discard the weighing tray. Repeat steps 7a–7c for the remaining samples.',
        ] },
        'Note the completion date of the grinding step in CHAMELEON.',
      ] },

      { h2: 'Line extraction' },
      { steps: [
        { t: 'Gather everything needed for line extraction in the bone preparation lab (Room 4): all crushed samples, the matching number of bone flow attachments and glass cells, O-rings, Porex microfilters, sample labels and general prep supplies.', sub: [
          'General prep supplies include disposable gloves, tweezers, microspoons, ethanol, DI water, Kimwipes, aluminum foil, plastic trays and tube blocks.',
        ] },
        'Bring everything to the fourth-floor bone preparation lab. Samples are transferred into the bone flow attachments there.',
        'Clear the workstation if needed. Dispose of line waste in the waste containers in the fourth-floor chemistry lab (Room 446).',
        { t: 'Set up a workstation with a plastic tray covered in aluminum foil. Gather one set of line apparatus.', sub: [
          'Always transfer samples over a clean, foil-covered surface.',
          'Work on one sample at a time to avoid contamination.',
        ] },
        'Prepare the adapters: place an O-ring over the lip of the shorter adapter. Place a microfilter, smooth side up, in the circular recess of the adapter, then press slowly and carefully along the edges with a gloved finger to trim off the excess. If the filter breaks, discard it and use a new one. The filter should sit snugly in the adapter. Repeat for the longer adapter.',
        { t: 'Attach the short adapter to the glass cell by inserting the cylinder approximately 0.75 in into the cell and twisting counterclockwise until it seals. The adapter should sit tightly and not move at all. Make sure it is sealed before adding the sample, but do not tighten it so much that the glass cell cracks.', sub: [
          'Every glass cell should have a layer of clear sticky tape along both outside edges, so no sample is lost if the glass cracks during the process.',
        ] },
        'Add the sample to the cell, now sealed by the short adapter. Let it sit loosely on the filter.',
        'Insert the longer adapter into the top of the glass cell, leaving approximately 0.75 in between the adapters for liquid to collect during extraction (up to 1 in for larger samples). Twist clockwise to seal the top of the cell. The adapter should sit tightly without moving. Make sure it is sealed before adding the apparatus to the line, but do not tighten it so much that the glass cell cracks.',
        'Attach the bone flow apparatus (short side down) to the line: first secure the cell to the fixture with the metal clamps, firmly enough that the apparatus does not move but not so tight that the cell could crack. Connect the flow tube at the short end to the matching bottom line attachment, then repeat with the longer end along the top of the fixture.',
        'Tape the preparation label to the top of the apparatus with clear sticky tape. **Samples must be clearly labeled before you move on.**',
        'Repeat steps 5–10 for each remaining sample until all samples are on the extraction line. Check that all adapters are tight, all connections are snug and all apparatus is securely attached.',
        { t: 'Start the LabVIEW program from the desktop icon labeled “automated collagen extraction program”.', sub: [
          'Start and save the run as a new project.',
          'Click **Start process**.',
          'Set the speed on the flow line to 0.255.',
          'Click **Run**.',
        ] },
        'Check that all connected tubes have started to pump.',
        'Check for leaks after 20 minutes.',
        'Check again after 30 minutes for any remaining leaks, and that the software’s leak check has finished and the extraction sequence has begun.',
        'Leave the program to run the extraction overnight.',
      ] },

      { h2: 'Gelatinizing' },
      { steps: [
        'When the line extraction has finished, gather a tube rack, 100 mL glass tubes, a metal scoop and aluminum foil for transferring samples from the line.',
        { t: 'Carefully remove the cells from the line: detach the bottom and top connectors (keep the bottom connector upright to avoid leaks) and loosen the clamp.', sub: [
          'Work on one at a time to avoid cross-contamination or spills.',
        ] },
        'Slowly loosen and remove the top adapter without spilling the liquid in the cell. Working over a clean piece of foil, carefully pour the contents of the cell into a glass tube, and use the scoop to add the remaining bone flakes. If there is less than about 5 mL of liquid, add DI water to the tube until there is enough.',
        'Cover the tube with a piece of foil and move the preparation label from the top adapter to the tube. Set it aside.',
        'Repeat steps 2–4 until all samples have been removed from the line and transferred into tubes.',
        'Empty all line waste into the waste bucket in the fourth-floor chemistry lab next door.',
        { t: 'Connect the bypass tubing to the line using the top and bottom connectors. Reset the speed on the flow line to 0.900. In LabVIEW, confirm the line is ready to be flushed by clicking **Start**.', sub: [
          'Check that every connection in use is flowing before leaving.',
          'Once the flush has finished, the line can be left as it is until next use.',
        ] },
        'Take the samples downstairs and place them on the hot plate at 70 °C overnight.',
      ] },

      { h2: 'Filtering and freezing' },
      { steps: [
        'Remove the samples from the hot plate and let them cool.',
        { t: 'Prepare the Autovials (syringes) and scintillation vials for filtering.', sub: [
          'Rinse both parts of each Autovial with DI water three times.',
          'Spray each scintillation vial with ethanol and shake until the inside is fully cleaned. Blow the vial dry with the nitrogen gun in the TIME Out room. The vial must be completely dry and free of contaminants before you continue.',
        ] },
        { t: 'Prepare a tray covered in aluminum foil. Work on one sample at a time to avoid contamination.', sub: [
          'Uncap one scintillation vial and place it on the tray. Cover it with the base of an Autovial.',
          { t: 'Remove the foil cover from one sample. Holding the Autovial securely over the scintillation vial, carefully pour the contents of the tube into the syringe.', sub: [
            'Make sure all the material, including the flakes, goes into the Autovial. If the Autovial balances safely on the vial without being held, use a clean metal scoop to transfer any remaining bone flakes into the syringe.',
          ] },
          { t: 'Holding the Autovial to the scintillation vial, place the plunger on the syringe and push it all the way down to filter the contents into the vial. Push carefully to avoid damaging the vial.', sub: [
            'The scintillation vial should be about half full of liquid; any solids stay trapped in the syringe.',
          ] },
          'Remove the preparation label from the tube and stick it on the scintillation vial.',
        ] },
        'Repeat steps 3a–3d until all samples have been filtered into scintillation vials.',
        { t: 'Using the angled scintillation vial rack, place the samples in the freezer overnight or until completely frozen.', sub: [
          'Samples must be frozen at an angle so the liquid does not expand and crack the vial.',
          'If there is not enough space on the rack, make an angled rack for the remaining vials from spare material such as foil or cardboard.',
        ] },
        'When the samples are fully frozen, loosen the caps and place them in the freeze dryer for 48 hours, or until completely dry.',
        'When freeze drying is finished, remove the samples from the freeze dryer and tighten the caps.',
      ] },
    ] },
  ],
};
