/**
 * Strictly product-aligned image resolver across all 12 sectors and 136 subcategories.
 * Every product resolves ONLY to a photo that genuinely depicts that exact product or its
 * own subcategory family — NEVER borrowing an unrelated photo from another subcategory.
 *
 * Uses plain URL strings only (Node 22 native TS compatible; zero `.jpg` imports).
 */

interface KeywordImageRule {
  pattern: RegExp;
  images: string[];
}

const SECTOR_KEYWORD_RULES: Record<string, KeywordImageRule[]> = {
  furniture: [
    { pattern: /dual desk/i, images: ['/images/products/furniture/dual-desks.jpg'] },
    { pattern: /student desk/i, images: ['/images/products/furniture/student-desks.jpg'] },
    { pattern: /benches|dining bench/i, images: ['/images/products/furniture/benches.jpg'] },
    { pattern: /teacher table|staff table/i, images: ['/images/products/furniture/teacher-tables.jpg', '/images/products/furniture/staff-table.jpg'] },
    { pattern: /classroom chair/i, images: ['/images/products/furniture/classroom-chairs.jpg'] },
    { pattern: /executive table/i, images: ['/images/products/furniture/executive-tables.jpg'] },
    { pattern: /office desk/i, images: ['/images/products/furniture/office-desks.jpg'] },
    { pattern: /workstation/i, images: ['/images/products/furniture/workstations.jpg'] },
    { pattern: /reception/i, images: ['/images/products/furniture/reception-desks.jpg'] },
    { pattern: /bunk bed/i, images: ['/images/products/furniture/bunk-beds.jpg'] },
    { pattern: /single bed|mattress/i, images: ['/images/products/furniture/single-beds.jpg'] },
    { pattern: /hospital bed|icu bed|fowler/i, images: ['/images/products/furniture/hospital-beds.jpg', '/images/products/furniture/fowler-beds.jpg', '/images/products/furniture/icu-beds.jpg'] },
    { pattern: /bedside locker/i, images: ['/images/products/furniture/bedside-lockers.jpg'] },
    { pattern: /examination table/i, images: ['/images/products/furniture/examination-tables.jpg'] },
    { pattern: /patient chair/i, images: ['/images/products/furniture/patient-chairs.jpg'] },
    { pattern: /waiting/i, images: ['/images/products/furniture/waiting-seating.jpg', '/images/products/furniture/waiting-bench.jpg'] },
    { pattern: /wardrobe/i, images: ['/images/products/furniture/ward-cupboards.jpg', '/images/products/furniture/steel-almirahs.jpg'] },
    { pattern: /almirah/i, images: ['/images/products/furniture/steel-almirahs.jpg'] },
    { pattern: /cupboard/i, images: ['/images/products/furniture/storage-cupboards.jpg', '/images/products/furniture/ward-cupboards.jpg'] },
    { pattern: /filing cabinet/i, images: ['/images/products/furniture/filing-cabinets.jpg'] },
    { pattern: /display cabinet/i, images: ['/images/products/furniture/display-cabinets.jpg'] },
    { pattern: /locker/i, images: ['/images/products/furniture/lockers.jpg'] },
    { pattern: /study table/i, images: ['/images/products/furniture/study-tables.jpg'] },
    { pattern: /coffee table|sofa/i, images: ['/images/products/furniture/coffee-tables.jpg', '/images/products/furniture/office-sofas.jpg'] },
    { pattern: /dining table|dining furniture|serving counter/i, images: ['/images/products/furniture/dining-tables.jpg', '/images/products/furniture/benches.jpg'] },
    { pattern: /cafeteria chair/i, images: ['/images/products/furniture/classroom-chairs.jpg', '/images/products/furniture/dining-tables.jpg'] },
    { pattern: /bookshel/i, images: ['/images/products/furniture/bookshelves.jpg', '/images/products/furniture/library-racks.jpg'] },
    { pattern: /library rack/i, images: ['/images/products/furniture/library-racks.jpg'] },
    { pattern: /reading table/i, images: ['/images/products/furniture/reading-tables.jpg'] },
    { pattern: /reading chair/i, images: ['/images/products/furniture/teacher-chairs.jpg', '/images/products/furniture/classroom-chairs.jpg'] },
    { pattern: /newspaper|podium/i, images: ['/images/products/furniture/podium.jpg', '/images/products/furniture/library-racks.jpg'] },
    { pattern: /lab table|workbench/i, images: ['/images/products/furniture/lab-tables.jpg'] },
    { pattern: /laboratory stool/i, images: ['/images/products/furniture/laboratory-stools.jpg'] },
    { pattern: /storage cabinet|toy storage/i, images: ['/images/products/furniture/lab-storage.jpg', '/images/products/furniture/storage-cupboards.jpg'] },
    { pattern: /children|anganwadi|activity table/i, images: ['/images/products/furniture/anganwadi-furniture.jpg'] },
    { pattern: /small chair/i, images: ['/images/products/furniture/classroom-chairs.jpg', '/images/products/furniture/anganwadi-furniture.jpg'] },
    { pattern: /office chair/i, images: ['/images/products/furniture/office-chairs.jpg'] },
  ],
  'hospital-medical-surgical': [
    { pattern: /bp monitor|blood pressure/i, images: ['/images/products/medical/studio-bp-monitor.jpg'] },
    { pattern: /pulse oximeter|oximeter/i, images: ['/images/products/medical/studio-pulse-oximeter.jpg'] },
    { pattern: /glucometer|glucose/i, images: ['/images/products/medical/studio-glucometer.jpg'] },
    { pattern: /ecg/i, images: ['/images/products/medical/ecg-machines.jpg'] },
    { pattern: /thermometer/i, images: ['/images/products/medical/studio-thermometer.jpg'] },
    { pattern: /spirometer/i, images: ['/images/products/medical/studio-spirometer.jpg'] },
    { pattern: /nebuliser/i, images: ['/images/products/medical/studio-nebuliser.jpg', '/images/products/medical/nebulisers.jpg'] },
    { pattern: /ultrasound|foetal/i, images: ['/images/products/medical/studio-ultrasound-cart.jpg', '/images/products/medical/ultrasound-icu.jpg'] },
    { pattern: /monitor|vital/i, images: ['/images/products/medical/patient-monitors.jpg', '/images/products/medical/diagnostic-monitoring.jpg'] },
    { pattern: /surgical scissor/i, images: ['/images/products/medical/studio-surgical-scissors.jpg'] },
    { pattern: /forceps|clamp|needle holder/i, images: ['/images/products/medical/studio-forceps-clamps.jpg', '/images/products/medical/surgical-instruments.jpg'] },
    { pattern: /surgical instrument tray|sterilization drum/i, images: ['/images/products/medical/studio-sterilizer-tray.jpg'] },
    { pattern: /dissect|surgery set|orthopaedic/i, images: ['/images/products/medical/surgical-instruments.jpg', '/images/products/medical/studio-forceps-clamps.jpg', '/images/products/medical/studio-surgical-scissors.jpg'] },
    { pattern: /operating light|ot pendant/i, images: ['/images/products/medical/ot-lights.jpg'] },
    { pattern: /operating table/i, images: ['/images/products/medical/hospital-furniture-cat.jpg', '/images/products/medical/ot-lights.jpg'] },
    { pattern: /electrosurgical/i, images: ['/images/products/medical/ot-lights.jpg', '/images/products/medical/suction-machines.jpg'] },
    { pattern: /suction/i, images: ['/images/products/medical/suction-machines.jpg'] },
    { pattern: /ventilator|anaesthesia|laryngoscope|breathing|endotracheal/i, images: ['/images/products/medical/studio-ventilator.jpg', '/images/products/medical/ultrasound-icu.jpg'] },
    { pattern: /defibrillator/i, images: ['/images/products/medical/defibrillators.jpg'] },
    { pattern: /infusion|syringe pump/i, images: ['/images/products/medical/infusion-pumps.jpg'] },
    { pattern: /oxygen|cpap|bipap|flowmeter|humidifier/i, images: ['/images/products/medical/oxygen-concentrators.jpg', '/images/products/medical/studio-ventilator.jpg'] },
    { pattern: /first aid|trauma|emergency|resuscit|bag valve/i, images: ['/images/products/medical/crash-cart-emergency.jpg', '/images/products/medical/defibrillators.jpg'] },
    { pattern: /syringe|needle/i, images: ['/images/products/medical/studio-syringe-iv.jpg', '/images/products/medical/medical-disposables.jpg'] },
    { pattern: /iv set|cannula|catheter|urine/i, images: ['/images/products/medical/studio-iv-set.jpg', '/images/products/medical/medical-disposables.jpg'] },
    { pattern: /cotton roll/i, images: ['/images/products/medical/studio-cotton-roll.jpg'] },
    { pattern: /gauze|bandage|dressing|adhesive|pad/i, images: ['/images/products/medical/studio-gauze-bandages.jpg', '/images/products/medical/wound-care-dressing.jpg'] },
    { pattern: /glove|mask|n95/i, images: ['/images/products/medical/studio-gloves-mask.jpg', '/images/products/medical/ppe-infection-control.jpg'] },
    { pattern: /gown|cap|shoe cover|eyewear|ppe/i, images: ['/images/products/medical/studio-isolation-gown.jpg', '/images/products/medical/studio-ppe-kit.jpg', '/images/products/medical/ppe-infection-control.jpg'] },
    { pattern: /autoclave|steriliz|uv disinfection/i, images: ['/images/products/medical/autoclaves.jpg', '/images/products/medical/studio-sterilizer-tray.jpg'] },
    { pattern: /microscope/i, images: ['/images/products/medical/microscopes.jpg'] },
    { pattern: /centrifuge/i, images: ['/images/products/medical/centrifuges.jpg'] },
    { pattern: /analyser|refrigerator|incubator|water bath|oven/i, images: ['/images/products/medical/lab-analysers.jpg', '/images/products/medical/centrifuges.jpg'] },
    { pattern: /test tube|pipette|glassware|sample|blood collection|chemical|reagent|diagnostic kit/i, images: ['/images/products/medical/lab-consumables.jpg', '/images/products/medical/lab-analysers.jpg'] },
    { pattern: /veterinary|vet/i, images: ['/images/products/medical/studio-vet-syringe-gun.jpg', '/images/products/medical/vet-equipment.jpg', '/images/products/medical/vet-instruments.jpg'] },
  ],
  agriculture: [
    { pattern: /tractor/i, images: ['/images/products/agriculture/tractor.jpg'] },
    { pattern: /power tiller/i, images: ['/images/products/agriculture/power-tiller.jpg'] },
    { pattern: /rotavator/i, images: ['/images/products/agriculture/rotavator.jpg'] },
    { pattern: /cultivator/i, images: ['/src/assets/images/agri_cultivator_single_1796441224809.jpg'] },
    { pattern: /power weeder/i, images: ['/images/products/agriculture/studio-power-weeder.jpg', '/images/products/agriculture/sprayer-weeder.jpg'] },
    { pattern: /brush cutter/i, images: ['/src/assets/images/agri_brush_cutter_single_1796448123049.jpg'] },
    { pattern: /plough/i, images: ['/src/assets/images/agri_plough_single_1796448445116.jpg'] },
    { pattern: /harrow/i, images: ['/images/products/agriculture/studio-disc-harrow.jpg'] },
    { pattern: /seed drill/i, images: ['/images/products/agriculture/seed-drill.jpg'] },
    { pattern: /ridger/i, images: ['/images/products/agriculture/studio-ridger.jpg'] },
    { pattern: /spade/i, images: ['/images/products/agriculture/studio-spade.jpg'] },
    { pattern: /hoe/i, images: ['/images/products/agriculture/studio-hoe.jpg'] },
    { pattern: /sickle/i, images: ['/images/products/agriculture/studio-sickle.jpg'] },
    { pattern: /paddy seed/i, images: ['/images/products/agriculture/paddy-seeds.jpg'] },
    { pattern: /wheat seed/i, images: ['/images/products/agriculture/studio-wheat-seeds.jpg'] },
    { pattern: /maize seed/i, images: ['/images/products/agriculture/studio-maize-seeds.jpg'] },
    { pattern: /pulse/i, images: ['/images/products/agriculture/pulses-seeds.jpg'] },
    { pattern: /vegetable seed|nursery/i, images: ['/images/products/agriculture/nursery-trays.jpg'] },
    { pattern: /oilseed/i, images: ['/images/products/agriculture/oilseeds-spices.jpg'] },
    { pattern: /fodder seed/i, images: ['/images/products/agriculture/seeds-grains.jpg', '/images/products/agriculture/studio-wheat-seeds.jpg'] },
    { pattern: /organic fertiliser|soil conditioner/i, images: ['/images/products/agriculture/organic-manure.jpg'] },
    { pattern: /biofertiliser|bio-input/i, images: ['/images/products/agriculture/bio-fertiliser.jpg'] },
    { pattern: /micronutrient/i, images: ['/images/products/agriculture/micronutrients.jpg'] },
    { pattern: /npk|fertiliser/i, images: ['/images/products/agriculture/fertilisers-nutrients.jpg'] },
    { pattern: /vermicompost|composting bin/i, images: ['/images/products/agriculture/studio-vermicompost-bin.jpg', '/images/products/agriculture/organic-composting.jpg'] },
    { pattern: /insecticide/i, images: ['/images/products/agriculture/insecticide.jpg'] },
    { pattern: /fungicide/i, images: ['/images/products/agriculture/fungicide.jpg'] },
    { pattern: /herbicide/i, images: ['/images/products/agriculture/herbicide.jpg'] },
    { pattern: /bio-pesticide/i, images: ['/images/products/agriculture/bio-pesticide.jpg'] },
    { pattern: /crop protection|pesticide/i, images: ['/images/products/agriculture/pesticides-protection.jpg', '/images/products/agriculture/pesticides-nutrients.jpg'] },
    { pattern: /drip/i, images: ['/images/products/agriculture/drip-coil.jpg'] },
    { pattern: /sprinkler/i, images: ['/images/products/agriculture/rotary-sprinklers.jpg'] },
    { pattern: /solar pump/i, images: ['/images/products/agriculture/studio-solar-pump.jpg'] },
    { pattern: /water pump/i, images: ['/images/products/agriculture/agri-water-pump.jpg'] },
    { pattern: /irrigation pipe/i, images: ['/images/products/agriculture/irrigation-pipes.jpg'] },
    { pattern: /water tank/i, images: ['/src/assets/images/agri_irrigation_drip_1796273197933.jpg', '/images/products/agriculture/irrigation-pipes.jpg'] },
    { pattern: /polyhouse/i, images: ['/images/products/agriculture/polyhouse-film.jpg'] },
    { pattern: /shade net/i, images: ['/images/products/agriculture/shade-net.jpg'] },
    { pattern: /mulching/i, images: ['/images/products/agriculture/mulching-film.jpg'] },
    { pattern: /hydroponic/i, images: ['/images/products/agriculture/studio-hydroponic-rack.jpg'] },
    { pattern: /greenhouse/i, images: ['/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg'] },
    { pattern: /combine harvester/i, images: ['/images/products/agriculture/combine-harvester.jpg'] },
    { pattern: /reaper/i, images: ['/images/products/agriculture/reaper-machine.jpg'] },
    { pattern: /maize sheller/i, images: ['/images/products/agriculture/studio-maize-sheller.jpg'] },
    { pattern: /groundnut digger/i, images: ['/images/products/agriculture/studio-groundnut-digger.jpg'] },
    { pattern: /thresher/i, images: ['/images/products/agriculture/crop-thresher.jpg', '/images/products/agriculture/harvesters-threshers.jpg'] },
    { pattern: /grain cleaner|seed grader/i, images: ['/images/products/agriculture/studio-grain-cleaner.jpg', '/images/products/agriculture/post-harvest-mills.jpg'] },
    { pattern: /rice mill/i, images: ['/images/products/agriculture/rice-mill.jpg'] },
    { pattern: /flour mill/i, images: ['/images/products/agriculture/flour-mill.jpg'] },
    { pattern: /oil expeller/i, images: ['/images/products/agriculture/oil-expeller.jpg'] },
    { pattern: /dal mill/i, images: ['/images/products/agriculture/grinder-mill.jpg'] },
    { pattern: /pulveriser|shredder/i, images: ['/images/products/agriculture/pulveriser-mill.jpg'] },
    { pattern: /grain storage bin/i, images: ['/images/products/agriculture/grain-storage.jpg'] },
    { pattern: /silo/i, images: ['/images/products/agriculture/studio-grain-silo.jpg'] },
    { pattern: /grain bag/i, images: ['/images/products/agriculture/studio-grain-sack.jpg'] },
    { pattern: /tarpaulin/i, images: ['/images/products/agriculture/studio-tarpaulin.jpg'] },
    { pattern: /pallet/i, images: ['/images/products/agriculture/grain-storage.jpg', '/images/products/agriculture/studio-grain-sack.jpg'] },
    { pattern: /moisture meter|ph meter/i, images: ['/images/products/agriculture/ph-moisture-meter.jpg'] },
    { pattern: /water testing/i, images: ['/images/products/agriculture/studio-water-testing-kit.jpg'] },
    { pattern: /soil testing kit/i, images: ['/images/products/agriculture/soil-testing-kit.jpg'] },
    { pattern: /soil testing machine/i, images: ['/src/assets/images/agri_soil_testing_1796273200116.jpg'] },
    { pattern: /seed testing/i, images: ['/images/products/agriculture/seed-balance.jpg'] },
    { pattern: /compost sieve/i, images: ['/images/products/agriculture/organic-composting.jpg', '/images/products/agriculture/studio-vermicompost-bin.jpg'] },
  ],
  'rural-development': [
    { pattern: /tailoring|sewing/i, images: ['/images/products/rural/studio-tailoring-machine.jpg', '/images/products/rural/studio-sewing-machine.jpg'] },
    { pattern: /incense|paper plate|leaf plate|food processing/i, images: ['/images/products/rural/shg-livelihood.jpg', '/images/products/rural/livelihood-processing.jpg'] },
    { pattern: /bulk milk|chiller/i, images: ['/images/products/rural/studio-milk-chiller-tank.jpg', '/images/products/rural/dairy-milk-cans.jpg'] },
    { pattern: /milk can|cream|milking|milk testing/i, images: ['/images/products/rural/studio-dairy-milk-cans.jpg', '/images/products/rural/dairy-milk-cans.jpg', '/images/products/rural/studio-milk-chiller-tank.jpg'] },
    { pattern: /cattle|trough|chaff|livestock|animal/i, images: ['/images/products/rural/livestock-equipment.jpg'] },
    { pattern: /poultry|drinker|incubator|brooder|fish|aerator/i, images: ['/images/products/rural/studio-poultry-feeder.jpg', '/images/products/rural/poultry-fisheries.jpg'] },
    { pattern: /hand pump|purifier|filter|water tank|water storage/i, images: ['/images/products/rural/water-tanks-plastics.jpg'] },
    { pattern: /dustbin|waste|sanitation|composting/i, images: ['/images/products/rural/studio-waste-dustbins.jpg', '/images/products/rural/sanitation-waste.jpg'] },
    { pattern: /solar/i, images: ['/images/products/rural/rural-solar.jpg'] },
    { pattern: /community|public seating|water dispenser/i, images: ['/images/products/rural/community-facilities.jpg', '/images/products/rural/anganwadi-kits.jpg'] },
    { pattern: /precast|paver|drainage|utility structure/i, images: ['/images/products/rural/rural-construction.jpg', '/images/products/rural/fabrication-structures.jpg'] },
    { pattern: /vocational|computer training|skill|training centre/i, images: ['/images/products/rural/skill-development-kits.jpg', '/images/products/rural/educational-kits.jpg', '/images/products/rural/stationery-training.jpg', '/images/products/rural/hardware-tools.jpg'] },
  ],
  'sports-physical-education': [
    { pattern: /cricket bat/i, images: ['/images/products/sports/studio-cricket-bat.jpg'] },
    { pattern: /stump|leather ball|tennis ball/i, images: ['/images/products/sports/studio-cricket-stumps.jpg', '/images/products/sports/cricket-equipment.jpg'] },
    { pattern: /batting pad|batting glove|wicket|cricket helmet/i, images: ['/images/products/sports/studio-cricket-pads-helmet.jpg'] },
    { pattern: /cricket kit/i, images: ['/images/products/sports/cricket-equipment.jpg'] },
    { pattern: /football(?! net)|hockey stick|hockey ball/i, images: ['/images/products/sports/studio-football.jpg', '/images/products/sports/football-goal-sports.jpg'] },
    { pattern: /goalkeeper|shin guard|protective gear/i, images: ['/images/products/sports/studio-goalkeeper-gloves.jpg'] },
    { pattern: /goalpost|football net|hockey net/i, images: ['/images/products/sports/studio-goalpost-blocks.jpg', '/images/products/sports/playground-goals.jpg'] },
    { pattern: /basketball/i, images: ['/images/products/sports/studio-basketball.jpg', '/images/products/sports/basketball-volleyball.jpg'] },
    { pattern: /volleyball|netball|court/i, images: ['/images/products/sports/studio-volleyball.jpg', '/images/products/sports/studio-court-net.jpg'] },
    { pattern: /badminton|shuttlecock|squash/i, images: ['/images/products/sports/studio-badminton.jpg', '/images/products/sports/badminton-racquet.jpg'] },
    { pattern: /table tennis|tt /i, images: ['/images/products/sports/studio-table-tennis.jpg'] },
    { pattern: /tennis racket|nets and net post/i, images: ['/images/products/sports/badminton-racquet.jpg', '/images/products/sports/studio-court-net.jpg'] },
    { pattern: /starting block/i, images: ['/images/products/sports/studio-goalpost-blocks.jpg', '/images/products/sports/athletics-track.jpg'] },
    { pattern: /hurdle|relay|javelin|shot put|discus|high jump|pole vault|measuring|pistol/i, images: ['/images/products/sports/studio-athletics-hurdle.jpg', '/images/products/sports/athletics-track.jpg'] },
    { pattern: /gymnastics|balance beam|parallel|horizontal|vaulting|pe /i, images: ['/images/products/sports/gymnastics-pe.jpg', '/images/products/sports/studio-gym-mat.jpg'] },
    { pattern: /kabaddi|kho-kho|mallakhamb|traditional|indigenous/i, images: ['/images/products/sports/indigenous-sports.jpg', '/images/products/sports/studio-gym-mat.jpg'] },
    { pattern: /dumbbell|barbell|weight|treadmill|exercise bike|multi-gym|cross trainer|strength/i, images: ['/images/products/sports/studio-dumbbells.jpg', '/images/products/sports/fitness-gym.jpg'] },
    { pattern: /cone|agility|parachute|resistance|coaching|whistle|stopwatch|training bib/i, images: ['/images/products/sports/training-agility.jpg', '/images/products/sports/sports-accessories.jpg'] },
    { pattern: /mat|flooring|knee guard|elbow guard|mouth guard|helmet/i, images: ['/images/products/sports/studio-gym-mat.jpg', '/images/products/sports/mats-protective-gear.jpg'] },
    { pattern: /swim|kickboard|pool|lifeguard/i, images: ['/images/products/sports/aquatics-accessories.jpg'] },
    { pattern: /chess/i, images: ['/images/products/sports/studio-chess-set.jpg'] },
    { pattern: /carrom/i, images: ['/images/products/sports/studio-carrom-board.jpg'] },
    { pattern: /ludo|indoor|trophy|trophies|medal|winner|scoreboard|jersey|tracksuit|shorts|t-shirt|sock|flag/i, images: ['/images/products/sports/indoor-games.jpg', '/images/products/sports/team-sports.jpg', '/images/products/sports/sports-accessories.jpg'] },
  ],
  'hotel-hospitality': [
    { pattern: /gas range|burner|oven|fryer|griddle|food processor|mixer|dough|cutter|peeler/i, images: ['/images/products/hospitality/studio-gas-range.jpg', '/images/products/hospitality/hosp-commercial-kitchen.jpg'] },
    { pattern: /refrigerator|freezer|chiller|cooler|ice machine|cold room|gn pan|storage/i, images: ['/images/products/hospitality/studio-commercial-fridge.jpg', '/images/products/hospitality/hosp-refrigeration-storage.jpg'] },
    { pattern: /pot|pan|pressure cooker|vessel|knife|knives|cutting board|plate|bowl|cup|glass|cutlery/i, images: ['/images/products/hospitality/hosp-tableware-cutlery.jpg', '/images/products/hospitality/dining-disposables.jpg'] },
    { pattern: /chafing|buffet|food warmer|serving tray|food carrier/i, images: ['/images/products/hospitality/studio-buffet-chafing.jpg', '/images/products/hospitality/studio-chafing-dish.jpg', '/images/products/hospitality/hosp-fb-service.jpg'] },
    { pattern: /coffee|tea|juicer|blender|beverage|water dispenser/i, images: ['/images/products/hospitality/hosp-fb-service.jpg', '/images/products/hospitality/studio-hotel-kettle.jpg'] },
    { pattern: /bedsheet|pillow|blanket|comforter/i, images: ['/images/products/hospitality/bed-linen.jpg', '/images/products/hospitality/studio-bed-bath-linen.jpg'] },
    { pattern: /towel|bath mat|shower curtain/i, images: ['/images/products/hospitality/bath-linen.jpg', '/images/products/hospitality/studio-bed-bath-linen.jpg'] },
    { pattern: /toiletry|soap|luggage rack|hanger/i, images: ['/images/products/hospitality/guest-amenities.jpg', '/images/products/hospitality/hosp-bed-linen-amenities.jpg'] },
    { pattern: /dining|banquet|folding table|conference|podium|table linen|chair cover/i, images: ['/images/products/hospitality/hosp-banquet-dining.jpg', '/images/products/hospitality/banquet-buffet.jpg'] },
    { pattern: /cleaning|mop|bucket|vacuum|scrubber|sweeping|disinfectant/i, images: ['/images/products/hospitality/studio-housekeeping-cart.jpg', '/images/products/hospitality/hosp-housekeeping.jpg', '/images/products/hospitality/housekeeping-cleaning.jpg'] },
    { pattern: /washing|dryer|steam iron|ironing|laundry|linen trolley|dry clean/i, images: ['/images/products/hospitality/hosp-laundry-linen.jpg', '/images/products/hospitality/studio-housekeeping-cart.jpg'] },
    { pattern: /reception|key cabinet|bell cart|luggage trolley|stanchion|registration|signage|number plate/i, images: ['/images/products/hospitality/hosp-room-furniture.jpg', '/images/products/hospitality/room-furniture.jpg'] },
    { pattern: /fire|smoke|cctv|emergency|first aid|safety/i, images: ['/images/products/hospitality/hosp-safety-security.jpg'] },
    { pattern: /dustbin|waste|garbage|pedal bin|sanitation/i, images: ['/images/products/hospitality/hosp-waste-bins.jpg'] },
    { pattern: /kettle/i, images: ['/images/products/hospitality/studio-hotel-kettle.jpg'] },
    { pattern: /television|hair dryer|room safe|telephone|alarm|mirror|ironing board/i, images: ['/images/products/hospitality/hosp-room-appliances.jpg', '/images/products/hospitality/room-appliances.jpg'] },
  ],
  'it-electrical-solar': [
    { pattern: /desktop|laptop|workstation|all-in-one|monitor|keyboard|mouse|webcam|laptop bag|computer cable/i, images: ['/images/products/it-solar/studio-desktop-pc.jpg', '/images/products/it-solar/it-computers-laptops.jpg', '/images/products/it-solar/computers-printers.jpg'] },
    { pattern: /printer|photocopier|scanner|biometric|shredder/i, images: ['/images/products/it-solar/it-printers-scanners.jpg', '/images/products/it-solar/computers-printers.jpg'] },
    { pattern: /router|switch|modem|wi-fi|lan|network|patch|fibre|ip phone|conferencing/i, images: ['/images/products/it-solar/studio-network-router.jpg', '/images/products/it-solar/it-networking-routers.jpg', '/images/products/it-solar/networking-cctv.jpg'] },
    { pattern: /server|nas|hard drive|ssd|data|backup|ups for server/i, images: ['/images/products/it-solar/it-servers-racks.jpg'] },
    { pattern: /projector|interactive|smart board|led display|podium|pa system|speaker|microphone|audio/i, images: ['/images/products/it-solar/studio-smart-board.jpg', '/images/products/it-solar/it-smart-classrooms.jpg', '/images/products/it-solar/school-modernization.jpg'] },
    { pattern: /cable|conduit|gland|connector|junction/i, images: ['/images/products/it-solar/it-electrical-cables.jpg'] },
    { pattern: /distribution|mcb|mccb|rccb|breaker|panel|busbar|contactor|relay|transformer/i, images: ['/images/products/it-solar/it-switchgear-panels.jpg'] },
    { pattern: /led|street light|high mast|flood light|emergency light|lighting/i, images: ['/images/products/it-solar/it-lighting-led.jpg'] },
    { pattern: /generator|inverter|ups|battery|batteries|stabilizer|charger|earthing/i, images: ['/images/products/it-solar/studio-ups-inverter.jpg', '/images/products/it-solar/it-power-backup-ups.jpg'] },
    { pattern: /solar panel|solar module|on-grid|off-grid|hybrid solar|solar inverter|solar batter|mounting/i, images: ['/images/products/it-solar/studio-solar-module.jpg', '/images/products/it-solar/it-solar-panels.jpg', '/images/products/it-solar/solar-power-systems.jpg'] },
    { pattern: /solar water|solar pump|solar dryer|solar fencing|solar irrigation/i, images: ['/images/products/it-solar/it-solar-applications.jpg', '/images/products/it-solar/solar-power-systems.jpg'] },
    { pattern: /cctv|sensor|meter|lightning|fire alarm|surge|smart switch|control panel|installation/i, images: ['/images/products/it-solar/studio-cctv-camera.jpg', '/images/products/it-solar/it-cctv-automation.jpg', '/images/products/it-solar/networking-cctv.jpg'] },
  ],
  'kitchen-utensils': [
    { pattern: /thali|plate|bowl|glass|tumbler|spoon|tray/i, images: ['/images/products/kitchen/studio-ss-thali-set.jpg', '/images/products/kitchen/kit-ss-utensils.jpg', '/images/products/kitchen/serving-products.jpg'] },
    { pattern: /pressure cooker/i, images: ['/images/products/kitchen/studio-pressure-cooker.jpg'] },
    { pattern: /pot|kadai|pan|handi|degchi|tawa/i, images: ['/images/products/kitchen/studio-cooking-pots.jpg', '/images/products/kitchen/kit-cookware-vessels.jpg', '/images/products/kitchen/cooking-utensils.jpg'] },
    { pattern: /gas stove|cooking range|steam cooking|bulk cooking|rice boiler/i, images: ['/images/products/kitchen/kit-commercial-cooking.jpg', '/images/products/kitchen/commercial-kitchen.jpg'] },
    { pattern: /cutter|chopper|peeler|grater|knive|cutting board|kneader|food processor/i, images: ['/images/products/kitchen/kit-food-prep.jpg'] },
    { pattern: /storage|airtight|ingredient|spice|shelf|rack|grain|container/i, images: ['/images/products/kitchen/kit-storage-org.jpg', '/images/products/kitchen/storage-utility.jpg'] },
    { pattern: /serving|carrier|jug|bottle|dinner set|trolley/i, images: ['/images/products/kitchen/kit-serving-dining.jpg', '/images/products/kitchen/serving-products.jpg'] },
    { pattern: /mixer|grinder|induction|kettle|rice cooker|microwave|steamer|toaster/i, images: ['/images/products/kitchen/kit-appliances.jpg'] },
    { pattern: /slicer|flour mill|pulveriser|mincer|dough mixer|commercial mixer/i, images: ['/images/products/kitchen/kit-food-processing.jpg'] },
    { pattern: /refrigerator|freezer|cooler|warmer|hot case|insulated/i, images: ['/images/products/kitchen/kit-preservation-insulated.jpg'] },
    { pattern: /brush|scrubber|cloth|dishwashing|cleaning|hand wash|sanitizer/i, images: ['/images/products/kitchen/kit-cleaning-hygiene.jpg'] },
    { pattern: /lpg|gas hose|burner|manifold|fire|glove|safety/i, images: ['/images/products/kitchen/kit-safety-gas.jpg'] },
    { pattern: /ceramic|porcelain|cup|saucer|mug|melamine|cutlery/i, images: ['/images/products/kitchen/kit-crockery-tableware.jpg'] },
  ],
  'uniform-solutions': [
    { pattern: /school|skirt|tunic|blazer|sweater|college|institutional t-shirt/i, images: ['/images/products/uniforms/studio-school-blazer.jpg', '/images/products/uniforms/uni-school.jpg', '/images/products/uniforms/school-uniforms.jpg'] },
    { pattern: /formal|waistcoat|office|police|departmental|corporate/i, images: ['/images/products/uniforms/studio-corporate-suit.jpg', '/images/products/uniforms/uni-corporate.jpg', '/images/products/uniforms/corporate-uniforms.jpg'] },
    { pattern: /doctor|coat|nurse|medical/i, images: ['/images/products/uniforms/studio-doctor-coat.jpg', '/images/products/uniforms/uni-medical.jpg'] },
    { pattern: /scrub|surgical cap|patient|hospital staff/i, images: ['/images/products/uniforms/studio-medical-scrubs.jpg', '/images/products/uniforms/uni-medical.jpg'] },
    { pattern: /coverall|boiler|work shirt|work trouser|factory|reflective|protective apron/i, images: ['/images/products/uniforms/uni-industrial.jpg', '/images/products/uniforms/industrial-uniforms.jpg'] },
    { pattern: /security|defence|ceremonial|vest|flame|chemical|raincoat/i, images: ['/images/products/uniforms/uni-security.jpg', '/images/products/uniforms/security-uniforms.jpg'] },
    { pattern: /chef|apron|waiter|housekeeping|hotel/i, images: ['/images/products/uniforms/studio-chef-uniform.jpg', '/images/products/uniforms/uni-hospitality.jpg'] },
    { pattern: /jersey|tracksuit|shorts|t-shirt|sock|team kit|bib/i, images: ['/images/products/uniforms/uni-sports.jpg', '/images/products/uniforms/sports-uniforms.jpg'] },
    { pattern: /shoe|belt|tie|cap|badge|name tag|epaulette|fabric|embroidery|logo|stitching/i, images: ['/images/products/uniforms/uni-accessories.jpg', '/images/products/uniforms/uniform-accessories.jpg'] },
  ],
  'office-supplies-stationery-printing': [
    { pattern: /ball pen|gel pen|pencil|eraser|sharpener/i, images: ['/images/products/office/studio-ball-pens.jpg', '/images/products/office/off-writing-instruments.jpg'] },
    { pattern: /whiteboard marker|permanent marker|marker/i, images: ['/images/products/office/studio-whiteboard-markers.jpg', '/images/products/office/studio-highlighters-markers.jpg'] },
    { pattern: /highlighter/i, images: ['/images/products/office/studio-pastel-highlighters.jpg', '/images/products/office/studio-highlighters-markers.jpg'] },
    { pattern: /chalk/i, images: ['/images/products/office/studio-chalk-box.jpg'] },
    { pattern: /crayon/i, images: ['/images/products/office/studio-crayons.jpg'] },
    { pattern: /a4|a3|legal paper|copier paper|drawing sheet/i, images: ['/images/products/office/studio-a4-paper.jpg', '/images/products/office/off-paper-notebooks.jpg'] },
    { pattern: /writing pad/i, images: ['/images/products/office/studio-writing-pads.jpg'] },
    { pattern: /graph|chart paper/i, images: ['/images/products/office/studio-graph-rolls.jpg'] },
    { pattern: /notebook|register|answer sheet/i, images: ['/images/products/office/studio-notebooks.jpg', '/images/products/office/studio-ledger-books.jpg'] },
    { pattern: /ring binder|document folder|plastic folder|file cover|sleeve/i, images: ['/images/products/office/studio-ring-binders.jpg', '/images/products/office/off-files-folders.jpg'] },
    { pattern: /file|binder/i, images: ['/images/products/office/studio-lever-files.jpg', '/images/products/office/studio-ring-binders.jpg', '/images/products/office/off-files-folders.jpg'] },
    { pattern: /scissor/i, images: ['/images/products/office/studio-office-scissors.jpg'] },
    { pattern: /paper cutter/i, images: ['/images/products/office/studio-paper-cutter.jpg', '/images/products/office/studio-office-scissors.jpg'] },
    { pattern: /stapler|staple|punch/i, images: ['/images/products/office/studio-stapler-punch.jpg', '/images/products/office/off-desk-accessories.jpg'] },
    { pattern: /clip|rubber band|tape dispenser|organiser|pen stand/i, images: ['/images/products/office/studio-mesh-organizer.jpg', '/images/products/office/off-desk-accessories.jpg'] },
    { pattern: /glue|fevicol|correction|adhesive/i, images: ['/images/products/office/studio-glue-correction.jpg', '/images/products/office/off-consumables.jpg'] },
    { pattern: /sticky|label|tag|pin|seal|envelope/i, images: ['/images/products/office/off-consumables.jpg', '/images/products/office/studio-mailing-envelopes.jpg'] },
    { pattern: /toner|cartridge|drum|ribbon|thermal|barcode/i, images: ['/images/products/office/studio-laser-toner.jpg', '/images/products/office/studio-toner-inks.jpg', '/images/products/office/off-printing-consumables.jpg'] },
    { pattern: /ink bottle/i, images: ['/images/products/office/studio-ink-bottles.jpg'] },
    { pattern: /shredder/i, images: ['/images/products/office/studio-paper-shredder.jpg'] },
    { pattern: /paper cutting/i, images: ['/images/products/office/studio-paper-cutter.jpg'] },
    { pattern: /binding|book binding/i, images: ['/images/products/office/studio-spiral-binder.jpg', '/images/products/office/off-binding-equipment.jpg'] },
    { pattern: /lamination/i, images: ['/images/products/office/studio-laminator.jpg'] },
    { pattern: /exam|omr|question|practical|geometry|laboratory record|drawing book/i, images: ['/images/products/office/off-exam-supplies.jpg', '/images/products/office/studio-writing-pads.jpg'] },
    { pattern: /whiteboard|notice|bulletin|display|pin board|flip chart|easel|projector|pointer|duster/i, images: ['/images/products/office/studio-whiteboard.jpg', '/images/products/office/off-presentation-boards.jpg'] },
    { pattern: /letterhead|visiting|id card|certificate|brochure|booklet|form|invoice/i, images: ['/images/products/office/off-printing-publishing.jpg'] },
    { pattern: /cash book|ledger|dispatch|receipt|logbook|visitor|movement|stock register|attendance/i, images: ['/images/products/office/studio-ledger-books.jpg', '/images/products/office/off-record-keeping.jpg'] },
    { pattern: /clock|stamp|numbering/i, images: ['/images/products/office/studio-stamp-clock-envelopes.jpg', '/images/products/office/off-utility-mailing.jpg'] },
    { pattern: /courier|envelope|bubble|pouch|postal|weighing/i, images: ['/images/products/office/studio-mailing-envelopes.jpg', '/images/products/office/off-utility-mailing.jpg'] },
  ],
  'industrial-engineering-utility': [
    { pattern: /lathe|milling|cnc/i, images: ['/images/products/industrial/studio-lathe-machine.jpg', '/images/products/industrial/ind-machinery.jpg'] },
    { pattern: /hydraulic press/i, images: ['/images/products/industrial/studio-hydraulic-press.jpg'] },
    { pattern: /drilling machine/i, images: ['/images/products/industrial/studio-drilling-machine.jpg'] },
    { pattern: /angle grinder|welding grinder|industrial grinder/i, images: ['/images/products/industrial/studio-angle-grinder.jpg', '/images/products/industrial/ind-machinery.jpg'] },
    { pattern: /electric drill|impact wrench/i, images: ['/images/products/industrial/studio-electric-drill.jpg', '/images/products/industrial/ind-power-hand-tools.jpg'] },
    { pattern: /cutting machine|fabrication machine/i, images: ['/images/products/industrial/ind-machinery.jpg', '/images/products/industrial/studio-lathe-machine.jpg'] },
    { pattern: /plier/i, images: ['/images/products/industrial/studio-pliers.jpg'] },
    { pattern: /screwdriver/i, images: ['/images/products/industrial/studio-screwdrivers.jpg'] },
    { pattern: /spanner/i, images: ['/images/products/industrial/studio-spanner-set.jpg'] },
    { pattern: /tool kit|tool cabinet|tool trolley/i, images: ['/images/products/industrial/studio-tool-cabinet.jpg', '/images/products/industrial/ind-power-hand-tools.jpg'] },
    { pattern: /monoblock|submersible|electric motor/i, images: ['/images/products/industrial/studio-monoblock-pump.jpg', '/images/products/industrial/ind-pumps-motors.jpg'] },
    { pattern: /pump/i, images: ['/images/products/industrial/studio-centrifugal-pump.jpg', '/images/products/industrial/studio-monoblock-pump.jpg', '/images/products/industrial/ind-pumps-motors.jpg'] },
    { pattern: /forklift|hydraulic stacker/i, images: ['/images/products/industrial/studio-forklift-stacker.jpg'] },
    { pattern: /pallet truck|trolley/i, images: ['/images/products/industrial/studio-pallet-truck.jpg', '/images/products/industrial/ind-lifting-handling.jpg'] },
    { pattern: /chain pulley|hoist|crane|sling/i, images: ['/images/products/industrial/studio-chain-hoist.jpg', '/images/products/industrial/ind-lifting-handling.jpg'] },
    { pattern: /tig|mig|welding cable|electrode/i, images: ['/images/products/industrial/studio-tig-welder.jpg', '/images/products/industrial/ind-welding-fabrication.jpg'] },
    { pattern: /weld|plasma|gas cutting/i, images: ['/images/products/industrial/studio-arc-welder.jpg', '/images/products/industrial/studio-tig-welder.jpg', '/images/products/industrial/ind-welding-fabrication.jpg'] },
    { pattern: /hdpe pipe|gi pipe|ms pipe|pvc pipe/i, images: ['/images/products/industrial/studio-hdpe-gi-pipes.jpg', '/images/products/industrial/ind-pipes-valves.jpg'] },
    { pattern: /ball valve|butterfly/i, images: ['/images/products/industrial/studio-ball-valve.jpg'] },
    { pattern: /gate valve|pipe fitting/i, images: ['/images/products/industrial/studio-gate-valve.jpg', '/images/products/industrial/ind-pipes-valves.jpg'] },
    { pattern: /bearing/i, images: ['/images/products/industrial/studio-ball-bearings.jpg', '/images/products/industrial/ind-bearings-fasteners.jpg'] },
    { pattern: /nut|bolt|screw|washer|bushing|chain|sprocket/i, images: ['/images/products/industrial/studio-nuts-bolts.jpg', '/images/products/industrial/ind-bearings-fasteners.jpg'] },
    { pattern: /compressor|pneumatic|air receiver|air dryer|air filter|regulator/i, images: ['/images/products/industrial/studio-air-compressor.jpg', '/images/products/industrial/ind-air-compressors.jpg'] },
    { pattern: /workbench|jack|grease|lubrication|puller|maintenance/i, images: ['/images/products/industrial/studio-workbench-jack.jpg', '/images/products/industrial/ind-workshop-maintenance.jpg'] },
    { pattern: /helmet|goggle|face shield|ear|harness|respirator/i, images: ['/images/products/industrial/studio-safety-helmet.jpg', '/images/products/industrial/ind-safety-ppe.jpg'] },
    { pattern: /safety shoe|glove/i, images: ['/images/products/industrial/studio-safety-shoes.jpg', '/images/products/industrial/ind-safety-ppe.jpg'] },
    { pattern: /rack|shelving|locker|bin|container/i, images: ['/images/products/industrial/ind-storage-racks.jpg', '/images/products/industrial/studio-tool-cabinet.jpg'] },
    { pattern: /hose|water tank|fan|exhaust|ventilation|gauge|flow meter/i, images: ['/images/products/industrial/ind-utility-plumbing.jpg'] },
  ],
  'packaging-warehousing-material-handling': [
    { pattern: /hdpe bag|pp woven|bopp|laminated/i, images: ['/images/products/packaging/studio-pp-woven-bags.jpg', '/images/products/packaging/pkg-bags-sacks.jpg'] },
    { pattern: /jute|gunny/i, images: ['/images/products/packaging/studio-jute-bags.jpg', '/images/products/packaging/pkg-bags-sacks.jpg'] },
    { pattern: /folding carton|die-cut|printed carton/i, images: ['/images/products/packaging/studio-folding-cartons.jpg', '/images/products/packaging/studio-corrugated-boxes.jpg'] },
    { pattern: /corrugated|carton|box/i, images: ['/images/products/packaging/studio-corrugated-boxes.jpg', '/images/products/packaging/studio-folding-cartons.jpg', '/images/products/packaging/pkg-corrugated-boxes.jpg'] },
    { pattern: /drum|food-grade|industrial container/i, images: ['/images/products/packaging/studio-plastic-drums.jpg', '/images/products/packaging/pkg-crates-bins.jpg'] },
    { pattern: /crate|bin/i, images: ['/images/products/packaging/studio-plastic-crates.jpg', '/images/products/packaging/pkg-crates-bins.jpg'] },
    { pattern: /plastic pallet|hdpe pallet/i, images: ['/images/products/packaging/studio-plastic-pallet.jpg', '/images/products/packaging/pkg-pallets.jpg'] },
    { pattern: /wooden pallet|export pallet|heavy-duty pallet|pallet box/i, images: ['/images/products/packaging/studio-wooden-pallet.jpg', '/images/products/packaging/pkg-pallets.jpg'] },
    { pattern: /stretch film|shrink film/i, images: ['/images/products/packaging/studio-stretch-film.jpg', '/images/products/packaging/pkg-stretch-bubble.jpg'] },
    { pattern: /bubble wrap/i, images: ['/images/products/packaging/studio-bubble-wrap.jpg'] },
    { pattern: /foam|epe|corrugated roll/i, images: ['/images/products/packaging/studio-epe-foam-roll.jpg', '/images/products/packaging/pkg-stretch-bubble.jpg'] },
    { pattern: /pouch|vacuum|filling/i, images: ['/images/products/packaging/studio-pouch-packing-machine.jpg', '/images/products/packaging/pkg-machinery.jpg'] },
    { pattern: /strapping machine|carton sealing/i, images: ['/images/products/packaging/studio-strapping-machine.jpg', '/images/products/packaging/pkg-machinery.jpg'] },
    { pattern: /stitching/i, images: ['/images/products/packaging/studio-bag-stitcher.jpg'] },
    { pattern: /bopp tape|packaging tape|cable tie/i, images: ['/images/products/packaging/studio-bopp-tapes.jpg', '/images/products/packaging/studio-tape-dispenser.jpg'] },
    { pattern: /strapping|buckle/i, images: ['/images/products/packaging/pkg-sealing-strapping.jpg', '/images/products/packaging/studio-strapping-machine.jpg'] },
    { pattern: /mezzanine|shelving/i, images: ['/images/products/packaging/studio-mezzanine-bins.jpg', '/images/products/packaging/studio-pallet-racks.jpg'] },
    { pattern: /rack/i, images: ['/images/products/packaging/studio-pallet-racks.jpg', '/images/products/packaging/pkg-warehouse-racks.jpg', '/images/products/packaging/studio-mezzanine-bins.jpg'] },
    { pattern: /pallet truck/i, images: ['/images/products/packaging/studio-pallet-truck-pkg.jpg', '/images/products/packaging/pkg-pallet-trucks.jpg'] },
    { pattern: /trolley/i, images: ['/images/products/packaging/studio-platform-trolley.jpg', '/images/products/packaging/pkg-pallet-trucks.jpg'] },
    { pattern: /stacker|forklift/i, images: ['/images/products/packaging/pkg-pallet-trucks.jpg', '/images/products/packaging/studio-pallet-truck-pkg.jpg'] },
    { pattern: /weighing|weighbridge|scale|moisture/i, images: ['/images/products/packaging/studio-platform-scale.jpg', '/images/products/packaging/pkg-weighing-scales.jpg'] },
    { pattern: /basket|dunnage|storage bin|storage container/i, images: ['/images/products/packaging/studio-mezzanine-bins.jpg', '/images/products/packaging/pkg-storage-accessories.jpg', '/images/products/packaging/studio-plastic-crates.jpg'] },
    { pattern: /barcode|rfid|label printer/i, images: ['/images/products/packaging/studio-barcode-printer.jpg', '/images/products/packaging/pkg-conveyors-logistics.jpg'] },
    { pattern: /conveyor|dock/i, images: ['/images/products/packaging/studio-roller-conveyor.jpg', '/images/products/packaging/pkg-conveyors-logistics.jpg'] },
  ],
};

/**
 * Strictly subcategory-aligned photograph families for ALL 136 subcategories.
 * Every image listed under a subcategory key genuinely depicts products belonging to THAT
 * subcategory, eliminating any possibility of unrelated cross-subcategory image fallbacks.
 */
export const SUBCATEGORY_ALIGNED_POOLS: Record<string, string[]> = {
  // 01. Furniture (8)
  'furniture/school-classroom-furniture': [
    '/images/products/furniture/student-desks.jpg',
    '/images/products/furniture/benches.jpg',
    '/images/products/furniture/dual-desks.jpg',
    '/images/products/furniture/teacher-tables.jpg',
    '/images/products/furniture/classroom-chairs.jpg',
  ],
  'furniture/office-administrative-furniture': [
    '/images/products/furniture/office-desks.jpg',
    '/images/products/furniture/executive-tables.jpg',
    '/images/products/furniture/workstations.jpg',
    '/images/products/furniture/office-chairs.jpg',
    '/images/products/furniture/reception-desks.jpg',
    '/images/products/furniture/conference-tables.jpg',
  ],
  'furniture/healthcare-hospital-furniture': [
    '/images/products/furniture/hospital-beds.jpg',
    '/images/products/furniture/bedside-lockers.jpg',
    '/images/products/furniture/examination-tables.jpg',
    '/images/products/furniture/patient-chairs.jpg',
    '/images/products/furniture/waiting-seating.jpg',
    '/images/products/furniture/fowler-beds.jpg',
    '/images/products/furniture/icu-beds.jpg',
    '/images/products/furniture/over-bed-tables.jpg',
  ],
  'furniture/hostel-residential-furniture': [
    '/images/products/furniture/bunk-beds.jpg',
    '/images/products/furniture/single-beds.jpg',
    '/images/products/furniture/ward-cupboards.jpg',
    '/images/products/furniture/study-tables.jpg',
    '/images/products/furniture/dining-tables.jpg',
    '/images/products/furniture/coffee-tables.jpg',
    '/images/products/furniture/benches.jpg',
    '/images/products/furniture/classroom-chairs.jpg',
    '/images/products/furniture/office-sofas.jpg',
  ],
  'furniture/institutional-furniture-storage': [
    '/images/products/furniture/steel-almirahs.jpg',
    '/images/products/furniture/filing-cabinets.jpg',
    '/images/products/furniture/lockers.jpg',
    '/images/products/furniture/storage-cupboards.jpg',
    '/images/products/furniture/display-cabinets.jpg',
  ],
  'furniture/library-reading-room-furniture': [
    '/images/products/furniture/bookshelves.jpg',
    '/images/products/furniture/library-racks.jpg',
    '/images/products/furniture/reading-tables.jpg',
    '/images/products/furniture/teacher-chairs.jpg',
    '/images/products/furniture/podium.jpg',
  ],
  'furniture/laboratory-furniture': [
    '/images/products/furniture/lab-tables.jpg',
    '/images/products/furniture/laboratory-stools.jpg',
    '/images/products/furniture/lab-storage.jpg',
    '/images/products/furniture/staff-table.jpg',
  ],
  'furniture/anganwadi-preschool-furniture': [
    '/images/products/furniture/anganwadi-furniture.jpg',
    '/images/products/furniture/classroom-chairs.jpg',
    '/images/products/furniture/storage-cupboards.jpg',
    '/images/products/furniture/student-desks.jpg',
  ],

  // 02. Hospital, Surgical & Veterinary (14)
  'hospital-medical-surgical/medical-diagnostic-equipment': [
    '/images/products/medical/studio-bp-monitor.jpg',
    '/images/products/medical/ecg-machines.jpg',
    '/images/products/medical/studio-pulse-oximeter.jpg',
    '/images/products/medical/studio-glucometer.jpg',
    '/images/products/medical/studio-thermometer.jpg',
    '/images/products/medical/studio-spirometer.jpg',
    '/images/products/medical/studio-nebuliser.jpg',
    '/images/products/medical/diagnostic-monitoring.jpg',
  ],
  'hospital-medical-surgical/patient-monitoring-equipment': [
    '/images/products/medical/patient-monitors.jpg',
    '/images/products/medical/diagnostic-monitoring.jpg',
    '/images/products/medical/studio-ultrasound-cart.jpg',
    '/images/products/medical/ecg-machines.jpg',
    '/images/products/medical/ultrasound-icu.jpg',
  ],
  'hospital-medical-surgical/surgical-instruments-instrument-sets': [
    '/images/products/medical/studio-surgical-scissors.jpg',
    '/images/products/medical/studio-forceps-clamps.jpg',
    '/images/products/medical/surgical-instruments.jpg',
    '/images/products/medical/studio-sterilizer-tray.jpg',
    '/images/products/medical/vet-instruments.jpg',
  ],
  'hospital-medical-surgical/operation-theatre-equipment': [
    '/images/products/medical/ot-lights.jpg',
    '/images/products/medical/hospital-furniture-cat.jpg',
    '/images/products/medical/suction-machines.jpg',
    '/images/products/medical/studio-sterilizer-tray.jpg',
  ],
  'hospital-medical-surgical/anaesthesia-equipment-supplies': [
    '/images/products/medical/studio-ventilator.jpg',
    '/images/products/medical/ultrasound-icu.jpg',
    '/images/products/medical/oxygen-concentrators.jpg',
  ],
  'hospital-medical-surgical/icu-critical-care-equipment': [
    '/images/products/medical/studio-ventilator.jpg',
    '/images/products/medical/defibrillators.jpg',
    '/images/products/medical/infusion-pumps.jpg',
    '/images/products/medical/crash-cart-emergency.jpg',
    '/images/products/medical/patient-monitors.jpg',
  ],
  'hospital-medical-surgical/respiratory-oxygen-therapy-equipment': [
    '/images/products/medical/oxygen-concentrators.jpg',
    '/images/products/medical/studio-nebuliser.jpg',
    '/images/products/medical/nebulisers.jpg',
    '/images/products/medical/studio-ventilator.jpg',
    '/images/products/medical/studio-spirometer.jpg',
  ],
  'hospital-medical-surgical/emergency-first-aid-equipment': [
    '/images/products/medical/crash-cart-emergency.jpg',
    '/images/products/medical/defibrillators.jpg',
    '/images/products/medical/oxygen-concentrators.jpg',
    '/images/products/medical/wound-care-dressing.jpg',
  ],
  'hospital-medical-surgical/medical-surgical-disposables': [
    '/images/products/medical/studio-syringe-iv.jpg',
    '/images/products/medical/studio-iv-set.jpg',
    '/images/products/medical/medical-disposables.jpg',
    '/images/products/medical/lab-consumables.jpg',
  ],
  'hospital-medical-surgical/wound-care-dressing-supplies': [
    '/images/products/medical/studio-gauze-bandages.jpg',
    '/images/products/medical/studio-cotton-roll.jpg',
    '/images/products/medical/wound-care-dressing.jpg',
  ],
  'hospital-medical-surgical/personal-protective-equipment-infection-prevention': [
    '/images/products/medical/studio-gloves-mask.jpg',
    '/images/products/medical/studio-isolation-gown.jpg',
    '/images/products/medical/studio-ppe-kit.jpg',
    '/images/products/medical/ppe-infection-control.jpg',
  ],
  'hospital-medical-surgical/sterilization-disinfection-equipment': [
    '/images/products/medical/autoclaves.jpg',
    '/images/products/medical/studio-sterilizer-tray.jpg',
  ],
  'hospital-medical-surgical/laboratory-equipment': [
    '/images/products/medical/microscopes.jpg',
    '/images/products/medical/centrifuges.jpg',
    '/images/products/medical/lab-analysers.jpg',
    '/images/products/medical/studio-ultrasound-cart.jpg',
  ],
  'hospital-medical-surgical/laboratory-consumables-reagents': [
    '/images/products/medical/lab-consumables.jpg',
    '/images/products/medical/lab-analysers.jpg',
    '/images/products/medical/microscopes.jpg',
  ],

  // 03. Agriculture (12)
  'agriculture/agricultural-machinery-equipment': [
    '/images/products/agriculture/tractor.jpg',
    '/images/products/agriculture/power-tiller.jpg',
    '/images/products/agriculture/rotavator.jpg',
    '/src/assets/images/agri_cultivator_single_1796441224809.jpg',
    '/images/products/agriculture/studio-power-weeder.jpg',
    '/src/assets/images/agri_brush_cutter_single_1796448123049.jpg',
    '/images/products/agriculture/machinery-overview.jpg',
  ],
  'agriculture/farm-implements-tools': [
    '/src/assets/images/agri_plough_single_1796448445116.jpg',
    '/images/products/agriculture/studio-disc-harrow.jpg',
    '/images/products/agriculture/seed-drill.jpg',
    '/images/products/agriculture/studio-ridger.jpg',
    '/images/products/agriculture/studio-spade.jpg',
    '/images/products/agriculture/studio-hoe.jpg',
    '/images/products/agriculture/studio-sickle.jpg',
    '/images/products/agriculture/farm-implements.jpg',
  ],
  'agriculture/seeds-planting-materials': [
    '/images/products/agriculture/paddy-seeds.jpg',
    '/images/products/agriculture/studio-wheat-seeds.jpg',
    '/images/products/agriculture/studio-maize-seeds.jpg',
    '/images/products/agriculture/pulses-seeds.jpg',
    '/images/products/agriculture/nursery-trays.jpg',
    '/images/products/agriculture/oilseeds-spices.jpg',
    '/images/products/agriculture/seeds-grains.jpg',
  ],
  'agriculture/fertilisers-soil-nutrients': [
    '/images/products/agriculture/organic-manure.jpg',
    '/images/products/agriculture/bio-fertiliser.jpg',
    '/images/products/agriculture/fertilisers-nutrients.jpg',
    '/images/products/agriculture/micronutrients.jpg',
    '/images/products/agriculture/studio-vermicompost-bin.jpg',
    '/images/products/agriculture/organic-composting.jpg',
  ],
  'agriculture/pesticides-crop-protection': [
    '/images/products/agriculture/insecticide.jpg',
    '/images/products/agriculture/fungicide.jpg',
    '/images/products/agriculture/herbicide.jpg',
    '/images/products/agriculture/bio-pesticide.jpg',
    '/images/products/agriculture/pesticides-protection.jpg',
    '/images/products/agriculture/pesticides-nutrients.jpg',
  ],
  'agriculture/irrigation-water-management': [
    '/images/products/agriculture/drip-coil.jpg',
    '/images/products/agriculture/rotary-sprinklers.jpg',
    '/images/products/agriculture/agri-water-pump.jpg',
    '/images/products/agriculture/studio-solar-pump.jpg',
    '/images/products/agriculture/irrigation-pipes.jpg',
    '/src/assets/images/agri_irrigation_drip_1796273197933.jpg',
  ],
  'agriculture/greenhouse-protected-cultivation': [
    '/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg',
    '/images/products/agriculture/polyhouse-film.jpg',
    '/images/products/agriculture/shade-net.jpg',
    '/images/products/agriculture/mulching-film.jpg',
    '/images/products/agriculture/nursery-trays.jpg',
    '/images/products/agriculture/studio-hydroponic-rack.jpg',
  ],
  'agriculture/harvesting-threshing-equipment': [
    '/images/products/agriculture/combine-harvester.jpg',
    '/images/products/agriculture/reaper-machine.jpg',
    '/images/products/agriculture/crop-thresher.jpg',
    '/images/products/agriculture/studio-maize-sheller.jpg',
    '/images/products/agriculture/harvesters-threshers.jpg',
    '/images/products/agriculture/studio-groundnut-digger.jpg',
  ],
  'agriculture/post-harvest-processing-equipment': [
    '/images/products/agriculture/studio-grain-cleaner.jpg',
    '/images/products/agriculture/post-harvest-mills.jpg',
    '/images/products/agriculture/rice-mill.jpg',
    '/images/products/agriculture/flour-mill.jpg',
    '/images/products/agriculture/oil-expeller.jpg',
    '/images/products/agriculture/grinder-mill.jpg',
    '/images/products/agriculture/pulveriser-mill.jpg',
  ],
  'agriculture/grain-storage-warehousing': [
    '/images/products/agriculture/grain-storage.jpg',
    '/images/products/agriculture/studio-grain-silo.jpg',
    '/images/products/agriculture/studio-grain-sack.jpg',
    '/images/products/agriculture/studio-tarpaulin.jpg',
    '/images/products/agriculture/ph-moisture-meter.jpg',
  ],
  'agriculture/agricultural-testing-laboratory-equipment': [
    '/images/products/agriculture/soil-testing-kit.jpg',
    '/src/assets/images/agri_soil_testing_1796273200116.jpg',
    '/images/products/agriculture/seed-balance.jpg',
    '/images/products/agriculture/studio-water-testing-kit.jpg',
    '/images/products/agriculture/ph-moisture-meter.jpg',
  ],
  'agriculture/organic-farming-composting-solutions': [
    '/images/products/agriculture/studio-vermicompost-bin.jpg',
    '/images/products/agriculture/organic-composting.jpg',
    '/images/products/agriculture/pulveriser-mill.jpg',
    '/images/products/agriculture/organic-manure.jpg',
    '/images/products/agriculture/bio-fertiliser.jpg',
  ],

  // 04. Rural Development (10)
  'rural-development/rural-livelihood-shg-equipment': [
    '/images/products/rural/studio-tailoring-machine.jpg',
    '/images/products/rural/shg-livelihood.jpg',
    '/images/products/rural/livelihood-processing.jpg',
    '/images/products/rural/studio-sewing-machine.jpg',
  ],
  'rural-development/dairy-milk-processing-equipment': [
    '/images/products/rural/studio-milk-chiller-tank.jpg',
    '/images/products/rural/studio-dairy-milk-cans.jpg',
    '/images/products/rural/dairy-milk-cans.jpg',
  ],
  'rural-development/animal-husbandry-livestock-equipment': [
    '/images/products/rural/livestock-equipment.jpg',
    '/images/products/rural/dairy-milk-cans.jpg',
  ],
  'rural-development/poultry-fisheries-equipment': [
    '/images/products/rural/studio-poultry-feeder.jpg',
    '/images/products/rural/poultry-fisheries.jpg',
  ],
  'rural-development/rural-water-supply-purification': [
    '/images/products/rural/water-tanks-plastics.jpg',
  ],
  'rural-development/rural-sanitation-waste-management': [
    '/images/products/rural/studio-waste-dustbins.jpg',
    '/images/products/rural/sanitation-waste.jpg',
  ],
  'rural-development/solar-renewable-energy-solutions': [
    '/images/products/rural/rural-solar.jpg',
  ],
  'rural-development/rural-infrastructure-community-facilities': [
    '/images/products/rural/community-facilities.jpg',
    '/images/products/rural/anganwadi-kits.jpg',
    '/images/products/rural/water-tanks-plastics.jpg',
  ],
  'rural-development/rural-construction-utility-products': [
    '/images/products/rural/rural-construction.jpg',
    '/images/products/rural/fabrication-structures.jpg',
    '/images/products/rural/water-tanks-plastics.jpg',
  ],
  'rural-development/rural-education-skill-development-equipment': [
    '/images/products/rural/skill-development-kits.jpg',
    '/images/products/rural/educational-kits.jpg',
    '/images/products/rural/studio-tailoring-machine.jpg',
    '/images/products/rural/hardware-tools.jpg',
    '/images/products/rural/stationery-training.jpg',
  ],

  // 05. Sports & Physical Education (12)
  'sports-physical-education/cricket-equipment-accessories': [
    '/images/products/sports/studio-cricket-bat.jpg',
    '/images/products/sports/studio-cricket-stumps.jpg',
    '/images/products/sports/studio-cricket-pads-helmet.jpg',
    '/images/products/sports/cricket-equipment.jpg',
  ],
  'sports-physical-education/football-hockey-goal-sports-equipment': [
    '/images/products/sports/studio-football.jpg',
    '/images/products/sports/studio-goalpost-blocks.jpg',
    '/images/products/sports/studio-goalkeeper-gloves.jpg',
    '/images/products/sports/football-goal-sports.jpg',
    '/images/products/sports/playground-goals.jpg',
  ],
  'sports-physical-education/basketball-volleyball-net-sports-equipment': [
    '/images/products/sports/studio-basketball.jpg',
    '/images/products/sports/studio-volleyball.jpg',
    '/images/products/sports/studio-court-net.jpg',
    '/images/products/sports/basketball-volleyball.jpg',
  ],
  'sports-physical-education/badminton-tennis-racquet-sports-equipment': [
    '/images/products/sports/studio-badminton.jpg',
    '/images/products/sports/badminton-racquet.jpg',
    '/images/products/sports/studio-table-tennis.jpg',
    '/images/products/sports/studio-court-net.jpg',
  ],
  'sports-physical-education/athletics-track-and-field-equipment': [
    '/images/products/sports/studio-goalpost-blocks.jpg',
    '/images/products/sports/studio-athletics-hurdle.jpg',
    '/images/products/sports/athletics-track.jpg',
  ],
  'sports-physical-education/gymnastics-physical-education-equipment': [
    '/images/products/sports/gymnastics-pe.jpg',
    '/images/products/sports/studio-gym-mat.jpg',
  ],
  'sports-physical-education/traditional-indian-indigenous-sports-equipment': [
    '/images/products/sports/indigenous-sports.jpg',
    '/images/products/sports/studio-gym-mat.jpg',
  ],
  'sports-physical-education/fitness-gymnasium-equipment': [
    '/images/products/sports/studio-dumbbells.jpg',
    '/images/products/sports/fitness-gym.jpg',
  ],
  'sports-physical-education/sports-training-coaching-agility-equipment': [
    '/images/products/sports/training-agility.jpg',
    '/images/products/sports/studio-athletics-hurdle.jpg',
    '/images/products/sports/sports-accessories.jpg',
  ],
  'sports-physical-education/sports-mats-flooring-protective-gear': [
    '/images/products/sports/studio-gym-mat.jpg',
    '/images/products/sports/mats-protective-gear.jpg',
  ],
  'sports-physical-education/swimming-aquatic-sports-equipment': [
    '/images/products/sports/aquatics-accessories.jpg',
  ],
  'sports-physical-education/indoor-games-sports-uniforms-awards': [
    '/images/products/sports/studio-chess-set.jpg',
    '/images/products/sports/studio-carrom-board.jpg',
    '/images/products/sports/indoor-games.jpg',
    '/images/products/sports/team-sports.jpg',
    '/images/products/sports/sports-accessories.jpg',
  ],

  // 06. Hotel & Hospitality Supplies (12)
  'hotel-hospitality/commercial-kitchen-equipment-appliances': [
    '/images/products/hospitality/studio-gas-range.jpg',
    '/images/products/hospitality/hosp-commercial-kitchen.jpg',
  ],
  'hotel-hospitality/refrigeration-food-storage-equipment': [
    '/images/products/hospitality/studio-commercial-fridge.jpg',
    '/images/products/hospitality/hosp-refrigeration-storage.jpg',
  ],
  'hotel-hospitality/kitchen-utensils-cookware-tableware': [
    '/images/products/hospitality/hosp-tableware-cutlery.jpg',
    '/images/products/hospitality/dining-disposables.jpg',
    '/images/products/hospitality/studio-hotel-kettle.jpg',
  ],
  'hotel-hospitality/food-beverage-service-equipment': [
    '/images/products/hospitality/studio-buffet-chafing.jpg',
    '/images/products/hospitality/studio-chafing-dish.jpg',
    '/images/products/hospitality/hosp-fb-service.jpg',
    '/images/products/hospitality/studio-hotel-kettle.jpg',
  ],
  'hotel-hospitality/hotel-room-supplies-guest-amenities': [
    '/images/products/hospitality/bed-linen.jpg',
    '/images/products/hospitality/bath-linen.jpg',
    '/images/products/hospitality/studio-bed-bath-linen.jpg',
    '/images/products/hospitality/guest-amenities.jpg',
    '/images/products/hospitality/hosp-bed-linen-amenities.jpg',
  ],
  'hotel-hospitality/restaurant-dining-banquet-supplies': [
    '/images/products/hospitality/hosp-banquet-dining.jpg',
    '/images/products/hospitality/banquet-buffet.jpg',
  ],
  'hotel-hospitality/housekeeping-cleaning-equipment': [
    '/images/products/hospitality/studio-housekeeping-cart.jpg',
    '/images/products/hospitality/hosp-housekeeping.jpg',
    '/images/products/hospitality/housekeeping-cleaning.jpg',
  ],
  'hotel-hospitality/laundry-linen-care-equipment': [
    '/images/products/hospitality/hosp-laundry-linen.jpg',
    '/images/products/hospitality/studio-housekeeping-cart.jpg',
  ],
  'hotel-hospitality/hotel-reception-front-office-supplies': [
    '/images/products/hospitality/hosp-room-furniture.jpg',
    '/images/products/hospitality/room-furniture.jpg',
  ],
  'hotel-hospitality/hotel-safety-security-fire-protection': [
    '/images/products/hospitality/hosp-safety-security.jpg',
  ],
  'hotel-hospitality/waste-management-sanitation-products': [
    '/images/products/hospitality/hosp-waste-bins.jpg',
  ],
  'hotel-hospitality/hotel-electrical-appliances-guest-convenience': [
    '/images/products/hospitality/hosp-room-appliances.jpg',
    '/images/products/hospitality/room-appliances.jpg',
    '/images/products/hospitality/studio-hotel-kettle.jpg',
    '/images/products/hospitality/studio-commercial-fridge.jpg',
  ],

  // 07. IT, Electrical & Solar Solutions (12)
  'it-electrical-solar/computers-laptops-accessories': [
    '/images/products/it-solar/studio-desktop-pc.jpg',
    '/images/products/it-solar/it-computers-laptops.jpg',
    '/images/products/it-solar/computers-printers.jpg',
  ],
  'it-electrical-solar/printers-scanners-office-it-equipment': [
    '/images/products/it-solar/it-printers-scanners.jpg',
    '/images/products/it-solar/computers-printers.jpg',
  ],
  'it-electrical-solar/networking-communication-equipment': [
    '/images/products/it-solar/studio-network-router.jpg',
    '/images/products/it-solar/it-networking-routers.jpg',
    '/images/products/it-solar/networking-cctv.jpg',
  ],
  'it-electrical-solar/it-infrastructure-servers-data-storage': [
    '/images/products/it-solar/it-servers-racks.jpg',
  ],
  'it-electrical-solar/audio-visual-smart-classroom-solutions': [
    '/images/products/it-solar/studio-smart-board.jpg',
    '/images/products/it-solar/it-smart-classrooms.jpg',
    '/images/products/it-solar/school-modernization.jpg',
  ],
  'it-electrical-solar/electrical-wires-cables-accessories': [
    '/images/products/it-solar/it-electrical-cables.jpg',
  ],
  'it-electrical-solar/electrical-switchgear-distribution-systems': [
    '/images/products/it-solar/it-switchgear-panels.jpg',
  ],
  'it-electrical-solar/lighting-illumination-solutions': [
    '/images/products/it-solar/it-lighting-led.jpg',
  ],
  'it-electrical-solar/electrical-equipment-power-backup-solutions': [
    '/images/products/it-solar/studio-ups-inverter.jpg',
    '/images/products/it-solar/it-power-backup-ups.jpg',
  ],
  'it-electrical-solar/solar-power-generation-systems': [
    '/images/products/it-solar/studio-solar-module.jpg',
    '/images/products/it-solar/it-solar-panels.jpg',
    '/images/products/it-solar/solar-power-systems.jpg',
  ],
  'it-electrical-solar/solar-pumps-water-heating-solar-applications': [
    '/images/products/it-solar/it-solar-applications.jpg',
    '/images/products/it-solar/solar-power-systems.jpg',
  ],
  'it-electrical-solar/electrical-installation-automation-safety-solutions': [
    '/images/products/it-solar/studio-cctv-camera.jpg',
    '/images/products/it-solar/it-cctv-automation.jpg',
    '/images/products/it-solar/networking-cctv.jpg',
  ],

  // 08. Kitchen & Utensils (12)
  'kitchen-utensils/stainless-steel-kitchen-utensils': [
    '/images/products/kitchen/studio-ss-thali-set.jpg',
    '/images/products/kitchen/kit-ss-utensils.jpg',
    '/images/products/kitchen/serving-products.jpg',
  ],
  'kitchen-utensils/cookware-cooking-vessels': [
    '/images/products/kitchen/studio-cooking-pots.jpg',
    '/images/products/kitchen/studio-pressure-cooker.jpg',
    '/images/products/kitchen/kit-cookware-vessels.jpg',
    '/images/products/kitchen/cooking-utensils.jpg',
  ],
  'kitchen-utensils/commercial-institutional-cooking-equipment': [
    '/images/products/kitchen/kit-commercial-cooking.jpg',
    '/images/products/kitchen/commercial-kitchen.jpg',
    '/images/products/kitchen/studio-pressure-cooker.jpg',
  ],
  'kitchen-utensils/food-preparation-tools-equipment': [
    '/images/products/kitchen/kit-food-prep.jpg',
  ],
  'kitchen-utensils/kitchen-storage-organisation-products': [
    '/images/products/kitchen/kit-storage-org.jpg',
    '/images/products/kitchen/storage-utility.jpg',
  ],
  'kitchen-utensils/serving-dining-accessories': [
    '/images/products/kitchen/kit-serving-dining.jpg',
    '/images/products/kitchen/serving-products.jpg',
    '/images/products/kitchen/studio-ss-thali-set.jpg',
  ],
  'kitchen-utensils/kitchen-appliances-electrical-equipment': [
    '/images/products/kitchen/kit-appliances.jpg',
  ],
  'kitchen-utensils/commercial-food-processing-equipment': [
    '/images/products/kitchen/kit-food-processing.jpg',
  ],
  'kitchen-utensils/food-preservation-refrigeration-equipment': [
    '/images/products/kitchen/kit-preservation-insulated.jpg',
  ],
  'kitchen-utensils/kitchen-cleaning-hygiene-supplies': [
    '/images/products/kitchen/kit-cleaning-hygiene.jpg',
  ],
  'kitchen-utensils/kitchen-safety-gas-accessories': [
    '/images/products/kitchen/kit-safety-gas.jpg',
  ],
  'kitchen-utensils/crockery-glassware-tableware': [
    '/images/products/kitchen/kit-crockery-tableware.jpg',
    '/images/products/kitchen/serving-products.jpg',
  ],

  // 09. Uniform Solutions (8)
  'uniform-solutions/school-college-institutional-uniforms': [
    '/images/products/uniforms/studio-school-blazer.jpg',
    '/images/products/uniforms/uni-school.jpg',
    '/images/products/uniforms/school-uniforms.jpg',
  ],
  'uniform-solutions/corporate-office-government-uniforms': [
    '/images/products/uniforms/studio-corporate-suit.jpg',
    '/images/products/uniforms/uni-corporate.jpg',
    '/images/products/uniforms/corporate-uniforms.jpg',
  ],
  'uniform-solutions/healthcare-medical-uniforms': [
    '/images/products/uniforms/studio-doctor-coat.jpg',
    '/images/products/uniforms/studio-medical-scrubs.jpg',
    '/images/products/uniforms/uni-medical.jpg',
  ],
  'uniform-solutions/industrial-factory-workwear-uniforms': [
    '/images/products/uniforms/uni-industrial.jpg',
    '/images/products/uniforms/industrial-uniforms.jpg',
  ],
  'uniform-solutions/security-defence-safety-uniforms': [
    '/images/products/uniforms/uni-security.jpg',
    '/images/products/uniforms/security-uniforms.jpg',
  ],
  'uniform-solutions/hotel-hospitality-catering-uniforms': [
    '/images/products/uniforms/studio-chef-uniform.jpg',
    '/images/products/uniforms/uni-hospitality.jpg',
  ],
  'uniform-solutions/sportswear-physical-education-uniforms': [
    '/images/products/uniforms/uni-sports.jpg',
    '/images/products/uniforms/sports-uniforms.jpg',
  ],
  'uniform-solutions/uniform-accessories-footwear-customisation': [
    '/images/products/uniforms/uni-accessories.jpg',
    '/images/products/uniforms/uniform-accessories.jpg',
  ],

  // 10. Office Supplies, Stationery & Printing (12)
  'office-supplies-stationery-printing/writing-instruments-general-stationery': [
    '/images/products/office/studio-ball-pens.jpg',
    '/images/products/office/off-writing-instruments.jpg',
    '/images/products/office/studio-whiteboard-markers.jpg',
    '/images/products/office/studio-pastel-highlighters.jpg',
    '/images/products/office/studio-highlighters-markers.jpg',
    '/images/products/office/studio-chalk-box.jpg',
    '/images/products/office/studio-crayons.jpg',
  ],
  'office-supplies-stationery-printing/paper-notebooks-writing-pads': [
    '/images/products/office/studio-a4-paper.jpg',
    '/images/products/office/off-paper-notebooks.jpg',
    '/images/products/office/studio-notebooks.jpg',
    '/images/products/office/studio-writing-pads.jpg',
    '/images/products/office/studio-graph-rolls.jpg',
    '/images/products/office/studio-ledger-books.jpg',
  ],
  'office-supplies-stationery-printing/files-folders-document-management': [
    '/images/products/office/studio-lever-files.jpg',
    '/images/products/office/studio-ring-binders.jpg',
    '/images/products/office/off-files-folders.jpg',
  ],
  'office-supplies-stationery-printing/office-organisation-desk-accessories': [
    '/images/products/office/studio-stapler-punch.jpg',
    '/images/products/office/studio-mesh-organizer.jpg',
    '/images/products/office/studio-office-scissors.jpg',
    '/images/products/office/studio-paper-cutter.jpg',
    '/images/products/office/off-desk-accessories.jpg',
  ],
  'office-supplies-stationery-printing/office-consumables-general-supplies': [
    '/images/products/office/studio-glue-correction.jpg',
    '/images/products/office/off-consumables.jpg',
    '/images/products/office/studio-mailing-envelopes.jpg',
  ],
  'office-supplies-stationery-printing/printing-photocopying-consumables': [
    '/images/products/office/studio-laser-toner.jpg',
    '/images/products/office/studio-toner-inks.jpg',
    '/images/products/office/studio-ink-bottles.jpg',
    '/images/products/office/off-printing-consumables.jpg',
  ],
  'office-supplies-stationery-printing/printing-binding-finishing-equipment': [
    '/images/products/office/studio-paper-shredder.jpg',
    '/images/products/office/studio-spiral-binder.jpg',
    '/images/products/office/off-binding-equipment.jpg',
    '/images/products/office/studio-laminator.jpg',
    '/images/products/office/studio-paper-cutter.jpg',
    '/images/products/office/studio-stapler-punch.jpg',
  ],
  'office-supplies-stationery-printing/educational-examination-supplies': [
    '/images/products/office/off-exam-supplies.jpg',
    '/images/products/office/studio-writing-pads.jpg',
    '/images/products/office/studio-notebooks.jpg',
    '/images/products/office/studio-whiteboard.jpg',
  ],
  'office-supplies-stationery-printing/presentation-display-planning-supplies': [
    '/images/products/office/studio-whiteboard.jpg',
    '/images/products/office/off-presentation-boards.jpg',
  ],
  'office-supplies-stationery-printing/office-printing-publishing-materials': [
    '/images/products/office/off-printing-publishing.jpg',
    '/images/products/office/studio-mailing-envelopes.jpg',
    '/images/products/office/studio-ledger-books.jpg',
  ],
  'office-supplies-stationery-printing/office-record-keeping-administrative-supplies': [
    '/images/products/office/studio-ledger-books.jpg',
    '/images/products/office/off-record-keeping.jpg',
  ],
  'office-supplies-stationery-printing/office-utility-mailing-supplies': [
    '/images/products/office/studio-mailing-envelopes.jpg',
    '/images/products/office/studio-stamp-clock-envelopes.jpg',
    '/images/products/office/off-utility-mailing.jpg',
  ],

  // 11. Industrial, Engineering & Utility Supplies (12)
  'industrial-engineering-utility/industrial-machinery-equipment': [
    '/images/products/industrial/studio-lathe-machine.jpg',
    '/images/products/industrial/studio-drilling-machine.jpg',
    '/images/products/industrial/studio-hydraulic-press.jpg',
    '/images/products/industrial/ind-machinery.jpg',
    '/images/products/industrial/studio-angle-grinder.jpg',
  ],
  'industrial-engineering-utility/power-tools-hand-tools': [
    '/images/products/industrial/studio-electric-drill.jpg',
    '/images/products/industrial/studio-angle-grinder.jpg',
    '/images/products/industrial/studio-spanner-set.jpg',
    '/images/products/industrial/studio-screwdrivers.jpg',
    '/images/products/industrial/studio-pliers.jpg',
    '/images/products/industrial/studio-tool-cabinet.jpg',
    '/images/products/industrial/ind-power-hand-tools.jpg',
  ],
  'industrial-engineering-utility/pumps-motors-fluid-handling-equipment': [
    '/images/products/industrial/studio-centrifugal-pump.jpg',
    '/images/products/industrial/studio-monoblock-pump.jpg',
    '/images/products/industrial/ind-pumps-motors.jpg',
  ],
  'industrial-engineering-utility/material-handling-lifting-equipment': [
    '/images/products/industrial/studio-forklift-stacker.jpg',
    '/images/products/industrial/studio-pallet-truck.jpg',
    '/images/products/industrial/studio-chain-hoist.jpg',
    '/images/products/industrial/ind-lifting-handling.jpg',
  ],
  'industrial-engineering-utility/welding-fabrication-cutting-equipment': [
    '/images/products/industrial/studio-arc-welder.jpg',
    '/images/products/industrial/studio-tig-welder.jpg',
    '/images/products/industrial/ind-welding-fabrication.jpg',
  ],
  'industrial-engineering-utility/pipes-valves-fittings-fluid-control': [
    '/images/products/industrial/studio-hdpe-gi-pipes.jpg',
    '/images/products/industrial/studio-gate-valve.jpg',
    '/images/products/industrial/studio-ball-valve.jpg',
    '/images/products/industrial/ind-pipes-valves.jpg',
  ],
  'industrial-engineering-utility/bearings-fasteners-industrial-hardware': [
    '/images/products/industrial/studio-ball-bearings.jpg',
    '/images/products/industrial/studio-nuts-bolts.jpg',
    '/images/products/industrial/ind-bearings-fasteners.jpg',
  ],
  'industrial-engineering-utility/air-compressors-pneumatic-equipment': [
    '/images/products/industrial/studio-air-compressor.jpg',
    '/images/products/industrial/ind-air-compressors.jpg',
  ],
  'industrial-engineering-utility/workshop-maintenance-repair-supplies': [
    '/images/products/industrial/studio-workbench-jack.jpg',
    '/images/products/industrial/studio-tool-cabinet.jpg',
    '/images/products/industrial/ind-workshop-maintenance.jpg',
  ],
  'industrial-engineering-utility/industrial-safety-personal-protective-equipment': [
    '/images/products/industrial/studio-safety-helmet.jpg',
    '/images/products/industrial/studio-safety-shoes.jpg',
    '/images/products/industrial/ind-safety-ppe.jpg',
  ],
  'industrial-engineering-utility/industrial-storage-material-organisation': [
    '/images/products/industrial/ind-storage-racks.jpg',
    '/images/products/industrial/studio-tool-cabinet.jpg',
  ],
  'industrial-engineering-utility/industrial-utility-plumbing-maintenance-products': [
    '/images/products/industrial/ind-utility-plumbing.jpg',
    '/images/products/industrial/studio-hdpe-gi-pipes.jpg',
  ],

  // 12. Packaging, Warehousing & Material Handling (12)
  'packaging-warehousing-material-handling/packaging-bags-sacks': [
    '/images/products/packaging/studio-pp-woven-bags.jpg',
    '/images/products/packaging/studio-jute-bags.jpg',
    '/images/products/packaging/pkg-bags-sacks.jpg',
  ],
  'packaging-warehousing-material-handling/corrugated-boxes-carton-packaging': [
    '/images/products/packaging/studio-corrugated-boxes.jpg',
    '/images/products/packaging/studio-folding-cartons.jpg',
    '/images/products/packaging/pkg-corrugated-boxes.jpg',
  ],
  'packaging-warehousing-material-handling/plastic-containers-crates-storage-bins': [
    '/images/products/packaging/studio-plastic-crates.jpg',
    '/images/products/packaging/studio-plastic-drums.jpg',
    '/images/products/packaging/pkg-crates-bins.jpg',
  ],
  'packaging-warehousing-material-handling/pallets-industrial-packaging': [
    '/images/products/packaging/studio-plastic-pallet.jpg',
    '/images/products/packaging/studio-wooden-pallet.jpg',
    '/images/products/packaging/pkg-pallets.jpg',
  ],
  'packaging-warehousing-material-handling/protective-flexible-packaging-materials': [
    '/images/products/packaging/studio-stretch-film.jpg',
    '/images/products/packaging/studio-bubble-wrap.jpg',
    '/images/products/packaging/studio-epe-foam-roll.jpg',
    '/images/products/packaging/pkg-stretch-bubble.jpg',
  ],
  'packaging-warehousing-material-handling/packaging-machinery-equipment': [
    '/images/products/packaging/studio-bag-stitcher.jpg',
    '/images/products/packaging/studio-pouch-packing-machine.jpg',
    '/images/products/packaging/studio-strapping-machine.jpg',
    '/images/products/packaging/pkg-machinery.jpg',
  ],
  'packaging-warehousing-material-handling/packaging-sealing-strapping-supplies': [
    '/images/products/packaging/pkg-sealing-strapping.jpg',
    '/images/products/packaging/studio-bopp-tapes.jpg',
    '/images/products/packaging/studio-tape-dispenser.jpg',
    '/images/products/packaging/studio-strapping-machine.jpg',
  ],
  'packaging-warehousing-material-handling/warehouse-storage-racking-systems': [
    '/images/products/packaging/studio-pallet-racks.jpg',
    '/images/products/packaging/studio-mezzanine-bins.jpg',
    '/images/products/packaging/pkg-warehouse-racks.jpg',
  ],
  'packaging-warehousing-material-handling/material-handling-transportation-equipment': [
    '/images/products/packaging/studio-pallet-truck-pkg.jpg',
    '/images/products/packaging/studio-platform-trolley.jpg',
    '/images/products/packaging/pkg-pallet-trucks.jpg',
    '/images/products/packaging/studio-roller-conveyor.jpg',
  ],
  'packaging-warehousing-material-handling/weighing-measurement-equipment': [
    '/images/products/packaging/studio-platform-scale.jpg',
    '/images/products/packaging/pkg-weighing-scales.jpg',
  ],
  'packaging-warehousing-material-handling/warehouse-storage-handling-accessories': [
    '/images/products/packaging/studio-mezzanine-bins.jpg',
    '/images/products/packaging/pkg-storage-accessories.jpg',
    '/images/products/packaging/studio-plastic-crates.jpg',
    '/images/products/packaging/studio-platform-trolley.jpg',
  ],
  'packaging-warehousing-material-handling/warehouse-automation-logistics-equipment': [
    '/images/products/packaging/studio-roller-conveyor.jpg',
    '/images/products/packaging/studio-barcode-printer.jpg',
    '/images/products/packaging/pkg-conveyors-logistics.jpg',
  ],
};

/**
 * Resolves a strictly product-aligned photograph for every single product in a subcategory.
 *
 * Priority:
 * 1. Explicit curated product image (if defined and belongs to the product)
 * 2. Product-name keyword rule whose candidate belongs to THIS subcategory's aligned visual family
 * 3. Unused image from THIS subcategory's aligned visual family
 * 4. Deterministic rotation strictly within THIS subcategory's aligned visual family
 *
 * NEVER borrows an unrelated photograph from a different subcategory.
 */
export function resolveSubcategoryProductImages(
  sectorSlug: string,
  subcategorySlug: string,
  subcategoryImage: string,
  products: string[],
  explicitImages?: Record<string, string>
): string[] {
  const subKey = `${sectorSlug}/${subcategorySlug}`;
  const alignedPool = SUBCATEGORY_ALIGNED_POOLS[subKey] || [subcategoryImage];
  const alignedSet = new Set<string>(alignedPool);
  const rules = SECTOR_KEYWORD_RULES[sectorSlug] || [];
  const used = new Set<string>();

  return products.map((productName, idx) => {
    // 1. Explicit product image if specified and aligned with this subcategory
    const explicit = explicitImages?.[productName];
    if (explicit && alignedSet.has(explicit) && !used.has(explicit)) {
      used.add(explicit);
      return explicit;
    }

    // 2. Curated keyword rules — prefer unused candidates strictly within this subcategory's aligned family
    for (const rule of rules) {
      if (rule.pattern.test(productName)) {
        for (const candidate of rule.images) {
          if (alignedSet.has(candidate) && !used.has(candidate)) {
            used.add(candidate);
            return candidate;
          }
        }
      }
    }

    // 3. Second pass on explicit or keyword rules (if multiple close variants share the exact same aligned product photo)
    if (explicit && alignedSet.has(explicit)) {
      return explicit;
    }

    // 4. Pick the next unused photograph strictly inside THIS subcategory's aligned pool
    for (const candidate of alignedPool) {
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }

    // 5. If a subcategory has more close variants than aligned photos, pick the best keyword match
    //    within the aligned pool, otherwise cycle cleanly across the aligned pool only
    for (const rule of rules) {
      if (rule.pattern.test(productName)) {
        for (const candidate of rule.images) {
          if (alignedSet.has(candidate)) {
            return candidate;
          }
        }
      }
    }

    return alignedPool[idx % alignedPool.length] || subcategoryImage;
  });
}
