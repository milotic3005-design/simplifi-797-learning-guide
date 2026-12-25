// Content for the six-module guided path.
//
// Editing rules (please keep):
//  - "{v}" renders the verify tag. Put it wherever a number, interval, limit or
//    fine detail belongs. Do NOT type CFU levels, BUD limits, pressures,
//    temperatures or testing intervals here: they change between editions.
//  - "**text**" renders bold.
//  - `rules.must` is for chapter requirements, `rules.best` for good practice.
//  - `visuals` are ids from visuals/index.js.

export const VERIFY_TAG = "[Verify in current USP chapter & state board rules]";

export const MODULES = [
  {
    n: 1,
    title: "The room protects the dose",
    topic: "Cleanroom layout, ISO classes, pressure and PEC/SEC basics",
    chapters: "USP <797> with <800> room design",
    objectives: [
      "Name each zone from corridor to hood and say what it is for.",
      "Explain what an ISO class measures, and rank ISO 5, 7 and 8 from cleanest to least clean.",
      "Predict which way air moves in a nonhazardous suite and in a hazardous suite.",
      "Tell a PEC from a SEC, and choose the right kind of hood for hazardous drugs.",
    ],
    explain: [
      {
        h: "Think of rooms inside rooms",
        p: [
          "People are the main source of germs and particles in a cleanroom. The layout deals with that in layers: each step toward the sterile product is cleaner than the one before it.",
          "You wash and garb in the **anteroom**. You work in the **buffer room**. The sterile product itself is only ever exposed inside the hood, which is the cleanest space of all.",
        ],
        visuals: ["suite"],
      },
      {
        h: "ISO class is a particle count",
        p: [
          "An ISO class tells you how many airborne particles are allowed in a set volume of air. **A lower number means cleaner air.** The hood is ISO 5, the buffer room is ISO 7 or cleaner, and an anteroom that serves only positive-pressure rooms is ISO 8 or cleaner. An anteroom that opens into a negative-pressure hazardous buffer room needs to be ISO 7 or cleaner.",
          "Particles matter because microbes travel on them. The exact particle limits are in the chapter's ISO table. {v}",
        ],
        visuals: ["iso"],
      },
      {
        h: "Pressure decides which way air leaks",
        p: [
          "Air always moves from higher pressure to lower pressure. In a nonhazardous suite the cleanest room has the highest pressure, so clean air pushes outward and dirty air stays out.",
          "Hazardous drugs change the goal. Now you also have to keep vapor and powder **in**, so the hazardous buffer room is negative to the spaces around it. The minimum and maximum differentials are set by the chapters. {v}",
        ],
        visuals: [],
      },
      {
        h: "PEC is the hood, SEC is the room",
        p: [
          "The **primary engineering control (PEC)** is the device that gives you ISO 5 air, such as a laminar airflow workbench or a biological safety cabinet. The **secondary engineering control (SEC)** is the room the PEC sits in.",
          "USP <800> adds a C for containment: the **C-PEC** is a vented hood that protects you as well as the product, and the **C-SEC** is the negative-pressure room around it.",
        ],
        visuals: ["pec"],
      },
    ],
    procedures: [
      {
        h: "Start-of-shift room check",
        steps: [
          "Before you garb, read the pressure gauge or monitor for each room. Check that each one shows the right **direction** (positive or negative) and is inside your SOP range.",
          "Record the readings, temperature and humidity on the facility log.",
          "Confirm that the PEC is running and shows no alarm. If it was switched off, follow your SOP for restart, cleaning and run time before use.",
          "Check that the certification sticker on the PEC and room is in date.",
          "Look for things that upset airflow: propped doors, blocked return grilles, cardboard, or carts parked in front of the hood.",
          "If any reading is out of range, stop. Do not compound. Tell the designated person and document what you found.",
        ],
      },
    ],
    mistakes: [
      { m: "Propping a door open to move supplies faster", why: "The pressure difference collapses within moments, and corridor air can reach the buffer room.", fix: "Stage supplies in the pass-through and open one door at a time." },
      { m: "Compounding hazardous drugs in a laminar airflow workbench", why: "That hood blows air across the product and straight at your face, carrying the drug with it.", fix: "Use a C-PEC such as a Class II BSC or a CACI." },
      { m: "Writing down a pressure reading without judging it", why: "A log full of out-of-range numbers shows the problem was seen and ignored.", fix: "Print the acceptable range on the log beside each entry." },
      { m: "Parking supplies over the front or rear grille of a BSC", why: "Blocked grilles break the air curtain that protects both you and the product.", fix: "Keep every item on the solid work surface." },
    ],
    rules: {
      must: [
        "Sterile manipulations take place in an ISO 5 PEC. Immediate-use compounding is a separate, limited provision with its own conditions. {v}",
        "Category 2 and Category 3 CSPs are made in a cleanroom suite. A PEC in a segregated compounding area (SCA) supports Category 1 only.",
        "PECs and classified rooms are certified before first use and again at the required interval. {v}",
        "Airflow is checked with smoke studies under dynamic conditions, meaning while someone is doing simulated work. {v}",
        "Pressure in classified suites is monitored, reviewed and documented at the required frequency. {v}",
        "Sterile hazardous drugs are compounded in a C-PEC that sits in a separate, externally vented, negative-pressure C-SEC. {v}",
      ],
      best: [
        "Post a simple map of expected pressure directions beside the monitors.",
        "Trend pressure readings each month so that slow drift is visible before a failure.",
        "Watch your own smoke study video with new staff. Nothing teaches airflow faster.",
        "Ask the certifier to explain any borderline result before leaving the site.",
      ],
    },
    roles: {
      Student: "Draw the suite from memory, then add arrows for the airflow.",
      Technician: "You will see drift first. Know your SOP range by heart.",
      Pharmacist: "Decide in advance who can stop compounding, and how staff reach them.",
    },
    quiz: [
      { q: "Which space has the cleanest air?", a: ["ISO 8 anteroom", "ISO 7 buffer room", "ISO 5 hood", "Unclassified corridor"], c: 2, r: "A lower ISO number means fewer particles. Critical work happens in ISO 5 air inside the PEC." },
      { q: "A hazardous buffer room should be ____ compared with the anteroom beside it.", a: ["Negative", "Positive", "Equal", "Either, if the door stays shut"], c: 0, r: "Negative pressure draws air into the room, which keeps hazardous vapor and powder from drifting out to staff." },
      { q: "The pressure monitor for your nonhazardous buffer room reads out of range. What comes first?", a: ["Finish the current batch, then report it", "Open the door for a while to equalize", "Record it and carry on", "Stop, tell the designated person and document it"], c: 3, r: "Out-of-range pressure means the room may not be protecting the product. Stop first, then escalate and record." },
      { q: "Your site has only a PEC in a segregated compounding area. Which category can it support?", a: ["Category 1 only", "Categories 1 and 2", "Category 3 with sterility testing", "Any category with a shorter BUD"], c: 0, r: "An SCA is not a classified cleanroom suite, so it supports Category 1 only. Category 2 and 3 need the full suite." },
      { q: "Why is a horizontal laminar airflow workbench wrong for hazardous drugs?", a: ["It is not ISO 5", "It blows air from the product toward the operator", "It is too noisy to monitor", "It cannot be cleaned"], c: 1, r: "The workbench protects the product, not the person. Hazardous work needs containment as well as clean air." },
    ],
  },
  {
    n: 2,
    title: "You are the biggest risk in the room",
    topic: "Hand hygiene, garbing order and hazardous vs nonhazardous PPE",
    chapters: "USP <797> and <800>",
    objectives: [
      "Wash hands and forearms in a repeatable order without missing the usual spots.",
      "Garb from dirtiest to cleanest and explain why the order matters.",
      "Say what extra PPE hazardous drug work needs, and why nonhazardous garb is not enough.",
      "Remove hazardous PPE without spreading residue.",
    ],
    explain: [
      {
        h: "Garb is a filter for people",
        p: [
          "You shed skin, hair and droplets constantly, even when you stand still. Garb traps them. It works only if it is put on in an order that never lets a dirty item touch a clean one.",
          "Hand washing removes soil and lowers the number of microbes. It does not make hands sterile. That is why sterile gloves go on last and are disinfected again and again.",
        ],
        visuals: ["wash"],
      },
      {
        h: "The order is your facility's to set",
        p: [
          "The current <797> lets each facility decide its garbing order, based on things like where the sink is. The order must then be written in the SOP and followed. **The sequence below is one common example, not the only right answer.**",
        ],
        visuals: ["sequence"],
      },
      {
        h: "Nonhazardous garb protects the drug. HD PPE also protects you.",
        p: [
          "With hazardous drugs, garb has two jobs. You wear two pairs of gloves tested for chemotherapy (ASTM D6978), a gown shown to resist hazardous drugs, and a second pair of shoe covers.",
          "A surgical mask is not respiratory protection. If there is a risk of breathing in drug, a respirator that has been fit-tested to you is needed.",
        ],
        visuals: ["garb", "cuff"],
      },
    ],
    procedures: [
      {
        h: "Hand hygiene and garbing (example order)",
        note: "Replace this with your facility's written order.",
        steps: [
          "Tell your supervisor if you have a rash, open sore, eye infection or active respiratory infection. You may need to stay out of the compounding area.",
          "Remove your outer layer, all hand and wrist jewelry, other exposed jewelry, and cosmetics. Leave phones and earbuds outside.",
          "Put on shoe covers one at a time, stepping over the line of demarcation as each foot is covered.",
          "Put on a head cover, a facial hair cover if needed, and a face mask. Tuck in all hair.",
          "Clean under your nails with a nail pick under warm running water.",
          "Wash hands and forearms up to the elbows with soap and water for at least the required time. {v}",
          "Dry completely with low-lint disposable towels or wipers.",
          "Put on a low-lint gown that closes fully and fits snugly at the wrists. Do not let it touch the floor.",
          "Rub alcohol-based hand sanitizer over your hands and let it dry fully.",
          "In a classified room or SCA, put on sterile, powder-free gloves. Pull each cuff over the gown sleeve.",
          "Apply sterile 70% isopropyl alcohol to the gloves and let it dry. Repeat often, and whenever you touch something that is not sterile.",
        ],
      },
      {
        h: "Taking off hazardous drug PPE",
        note: "Your SOP decides the exact location and order.",
        steps: [
          "Still inside the C-PEC, wipe down and remove the **outer** gloves, turning them inside out. Put them in a sealable bag or an HD waste container.",
          "In the doffing area, remove the outer shoe covers as you leave the C-SEC. Do not let them touch a clean floor.",
          "Unfasten the gown and roll it away from you, inside out, touching only the inside. Discard it as HD waste.",
          "Remove eye protection, face protection and respirator by the straps, not the front.",
          "Remove the inner gloves last, inside out.",
          "Wash hands with **soap and water**. Alcohol sanitizer does not remove drug residue.",
        ],
      },
    ],
    mistakes: [
      { m: "Putting gloves on before the sanitizer has dried", why: "The alcohol has not finished working, and damp hands tear gloves.", fix: "Wait until your hands feel fully dry." },
      { m: "Leaving a gap between glove cuff and sleeve", why: "Bare skin sheds into the hood, and with HDs it is a direct route for exposure.", fix: "Pull the cuff over the sleeve, then raise your arms to test it." },
      { m: "Wearing HD gown or shoe covers out to the pharmacy", why: "Residue travels to keyboards, phones and people who are not wearing PPE.", fix: "Doff in the marked area, every time." },
      { m: "Using sanitizer in place of a wash after HD work", why: "Sanitizer moves drug around the skin. It does not take it away.", fix: "Use soap and water." },
      { m: "Scrubbing with a brush", why: "Brushes damage skin and make it shed more.", fix: "Use a nail pick for nails and friction for everything else." },
    ],
    rules: {
      must: [
        "Hands and forearms are washed up to the elbows with soap and water before compounding. {v}",
        "The facility sets the garbing order and writes it in the SOP.",
        "Alcohol-based hand rub is used before sterile gloves, and sterile gloves are put on in a classified room or SCA.",
        "Sterile 70% IPA is applied to gloves right before compounding and regularly while you work.",
        "Hand and wrist jewelry and other items that could interfere with garb are removed. Artificial nails and nail extensions are not worn. {v}",
        "For sterile HD compounding: two pairs of chemotherapy gloves meeting ASTM D6978 with the outer pair sterile, an HD-resistant gown, and head, hair and shoe covers, including a second pair of shoe covers. {v}",
        "HD gloves and gowns are changed on schedule, and at once if torn, punctured or contaminated. {v}",
      ],
      best: [
        "Fix a mirror and a photo of correct garb at the point where you enter.",
        "Pair up for a quick garb check before the first dose of the day.",
        "Use a different colored inner glove, so that a tear in the outer glove shows.",
        "Set a timer in the C-SEC for glove changes.",
      ],
    },
    roles: {
      Student: "Say each step out loud as you practice it. Gaps show up quickly.",
      Technician: "Choose a glove size that is snug at the fingertips. Loose tips cause touch errors.",
      Pharmacist: "Read the SOP order while you watch someone garb. Drift hides in habit.",
    },
    quiz: [
      { q: "Under the current <797>, who decides the exact garbing order?", a: ["Each technician", "The glove manufacturer", "The facility, in its written SOP", "The hood certifier"], c: 2, r: "The facility sets the order to fit its layout and documents it. Once it is written, everyone follows it." },
      { q: "After compounding a hazardous drug you remove your inner gloves. What next?", a: ["Alcohol hand sanitizer", "Soap and water", "Sterile 70% IPA", "New gloves straight away"], c: 1, r: "Soap and water physically removes drug residue. Alcohol only spreads it." },
      { q: "Where should the glove cuff sit?", a: ["Over the gown sleeve", "Under the gown sleeve", "Folded back at the wrist", "It does not matter if the gown is long"], c: 0, r: "For the sterile outer glove, the cuff goes over the sleeve so that no skin or inner clothing is exposed. With HD double gloving, the inner glove goes under the gown cuff." },
      { q: "Which item protects you from breathing in a hazardous powder?", a: ["A surgical mask", "Two surgical masks", "A face shield alone", "A fit-tested respirator"], c: 3, r: "Surgical masks catch the droplets you give out. They do not seal to the face, so they are not respiratory protection." },
      { q: "You scratch your cheek while wearing sterile gloves. What should you do?", a: ["Nothing, if the mask is on", "Apply sterile 70% IPA and carry on, whatever happened", "Treat the gloves as contaminated and follow your SOP to replace them", "Wipe the glove on your gown"], c: 2, r: "Skin is heavily colonized. Alcohol is a routine disinfecting step, not a repair for gross contamination, so replacing the gloves is the safe choice." },
    ],
  },
  {
    n: 3,
    title: "Protect the first air",
    topic: "Aseptic technique, critical sites, and needle, syringe and vial skills",
    chapters: "USP <797> technique, with <800> notes",
    objectives: [
      "Define first air and keep it flowing over every critical site.",
      "Point to the critical sites on a needle, syringe, vial and ampule.",
      "Withdraw from a vial with less coring and without building up pressure.",
      "Open an ampule safely and keep glass out of the dose.",
    ],
    explain: [
      {
        h: "First air is air nothing has touched",
        p: [
          "**First air** is the air leaving the HEPA filter before it meets any object. It is the cleanest air you will ever work in. Once it passes your hand, a vial or a sleeve, it can carry particles.",
          "So ask one question at every move: **is anything between the filter and my critical site?** In a horizontal hood, the filter is behind the work. In a vertical hood, it is above.",
        ],
        visuals: ["firstairvideo", "firstair"],
      },
      {
        h: "Critical sites are where germs get in",
        p: [
          "A critical site is any surface that touches the sterile fluid, or an opening that leads to it. You never touch these. If you do, that item is finished, however clean your gloves look.",
        ],
        visuals: ["syringe"],
      },
      {
        h: "Vials are sealed, so pressure builds",
        p: [
          "If you take liquid out of a sealed vial, a vacuum forms and pulls back on the plunger. For nonhazardous drugs you replace the volume with a little less air than the liquid you plan to remove.",
          "**Never build up pressure in a hazardous drug vial.** When the needle comes out, a pressurized vial sprays. Keep it slightly negative, or use a closed system transfer device (Module 6).",
        ],
        visuals: ["vial", "coring"],
      },
    ],
    procedures: [
      {
        h: "Withdraw from a vial (nonhazardous solution)",
        steps: [
          "Check drug, strength, expiration and appearance. Wipe the items with sterile 70% IPA on low-lint wipers before they enter the PEC.",
          "Arrange supplies side by side, so that nothing sits upstream of anything else. Work well inside the hood, not at its front edge.",
          "Remove the vial cap. Wipe the stopper with a sterile 70% IPA swab using friction, then **let it dry**. Do not blow on it or fan it.",
          "Open the syringe and needle packages by peeling, not by pushing through the paper. Attach the needle without touching the syringe tip or the needle hub.",
          "Draw in slightly less air than the volume you want to withdraw.",
          "Rest the needle bevel up at an angle on the stopper, and finish upright. Follow your SOP on when to straighten: pressing the needle upright inside the rubber can raise needlestick risk. This may cut down on coring.",
          "Invert the vial, keeping your fingers out of the first air around the needle and stopper.",
          "Exchange air and liquid in small amounts. Hold the plunger by its flat end, never by the ribbed shaft.",
          "Tap out bubbles, push the extra air into the vial, and check the volume at the edge of the plunger that touches the liquid.",
          "Withdraw the needle and inspect the liquid for cores or particles before you use it.",
        ],
      },
      {
        h: "Open and draw from an ampule",
        steps: [
          "Tap or swirl the ampule so that liquid leaves the neck.",
          "Wipe the neck with sterile 70% IPA and let it dry.",
          "Hold it with a sterile wipe around the neck. Snap **away from you and toward the side wall** of the hood, never toward the HEPA filter.",
          "Attach a filter needle or filter straw. Tilt the ampule and draw up the liquid.",
          "**Change to a new, regular needle** before you inject. Pushing back through the same filter releases the trapped glass.",
          "Discard the ampule in a sharps container and check the solution for glass.",
        ],
      },
    ],
    mistakes: [
      { m: "Passing a hand over an open vial in a vertical flow hood", why: "The filter is above, so your hand sheds straight down onto the stopper.", fix: "Move around open sites, not over them." },
      { m: "Entering a stopper that is still wet with alcohol", why: "The alcohol needs contact and drying time to work, and wet alcohol can be carried into the vial.", fix: "Count to dry. Set up the next item while you wait." },
      { m: "Touching the ribbed plunger shaft", why: "The shaft slides inside the barrel, so whatever is on it goes in too.", fix: "Push and pull using only the flat end." },
      { m: "Using one filter needle to draw up and to inject", why: "Glass caught on the filter is flushed into the final container.", fix: "Filter one way, then switch needles." },
      { m: "Forcing air into a hazardous drug vial", why: "Pressure pushes out drug aerosol when the needle comes out.", fix: "Use negative-pressure technique or a CSTD." },
    ],
    rules: {
      must: [
        "Critical sites are exposed only to ISO 5 first air during compounding.",
        "Items are wiped with an appropriate agent and low-lint wipers before they go into the PEC. {v}",
        "Vial stoppers, ampule necks and other critical sites are disinfected with sterile 70% IPA and allowed to dry before entry.",
        "Staff pass aseptic competency testing before they compound on their own (Module 5).",
        "Finished CSPs are visually inspected before release. {v}",
      ],
      best: [
        "Rehearse the hand movements with empty vials before you try a real dose.",
        "Lay items out left to right in the order you will use them.",
        "Limit fast movement and talking in the buffer room.",
        "Stay within your site's maximum syringe fill, especially for HDs, so that the plunger cannot slip out.",
      ],
    },
    roles: {
      Student: "Film your hands from the side. Look for anything crossing the first air.",
      Technician: "Keep the syringe and vial in line so that both hands stay downstream.",
      Pharmacist: "Check technique as well as volume. A correct dose can still be contaminated.",
    },
    quiz: [
      { q: "In a vertical flow hood, where does first air come from?", a: ["The front opening", "The back wall", "The work surface", "Above the work"], c: 3, r: "Vertical hoods push HEPA-filtered air downward, so a hand held above an item blocks its first air." },
      { q: "Which part of a syringe may your gloved fingers touch?", a: ["The syringe tip", "The outside of the barrel", "The ribbed plunger shaft", "The inside of the needle hub"], c: 1, r: "The outside of the barrel never meets the fluid. The tip, hub and plunger shaft are all critical." },
      { q: "Why is a new needle needed after drawing from an ampule with a filter needle?", a: ["To keep trapped glass from being pushed into the dose", "Because filter needles are always blunt", "To remove air bubbles", "To lower the pressure in the ampule"], c: 0, r: "A filter needle works in one direction. Injecting back through it releases the glass it caught." },
      { q: "You wiped a vial stopper two seconds ago and it is still wet. What now?", a: ["Blow gently on it", "Wave the vial in the airflow", "Let it dry on its own, then enter", "Dry it with your glove"], c: 2, r: "Alcohol disinfects while it is in contact and drying. Blowing or touching adds germs back." },
      { q: "What is the main danger of adding too much air to a hazardous drug vial?", a: ["The drug loses strength", "Drug sprays or aerosolizes when the needle comes out", "The stopper dries out", "The label falls off"], c: 1, r: "Positive pressure in the vial is released through the needle track, which exposes you and contaminates the hood." },
    ],
  },
  {
    n: 4,
    title: "Every date needs a reason",
    topic: "BUD categories and documentation basics",
    chapters: "USP <797>",
    objectives: [
      "Explain the difference between a beyond-use date and an expiration date.",
      "Sort a preparation into immediate use, Category 1, 2 or 3.",
      "List what can shorten a BUD, and choose the shortest limit.",
      "Tell a master formulation record from a compounding record.",
    ],
    explain: [
      {
        h: "BUD and expiration are not the same",
        p: [
          "A manufacturer sets an **expiration date** using testing on its own sealed product. You assign a **beyond-use date (BUD)** to something you compounded. After the BUD, the preparation must not be used.",
          "The clock starts when compounding starts, not when the label prints. {v}",
        ],
        visuals: [],
      },
      {
        h: "The category comes from how and where it was made",
        p: [
          "The current <797> dropped the old low, medium and high risk levels. Categories depend mostly on the environment, along with starting ingredients, method, storage and testing.",
          "**Category 1** has the shortest dates and may be made in an SCA. **Category 2** needs a cleanroom suite. **Category 3** can go longest, but needs sterility testing plus extra garb, personnel and monitoring requirements.",
        ],
        visuals: ["budpath"],
      },
      {
        h: "The shortest limit always wins",
        p: [
          "A category gives you a **ceiling based on sterility risk**. It says nothing about whether the drug is still potent. You also need stability evidence for that drug, strength, diluent and container, and you need to look at the dates of the ingredients.",
          "Line up every limit and use the earliest one. This site shows no day limits on purpose. Read them from the BUD tables in the chapter. {v}",
        ],
        visuals: ["shortest"],
      },
      {
        h: "If it is not written down, you cannot prove it",
        p: [
          "A **master formulation record (MFR)** is the recipe. A **compounding record (CR)** is the proof of what happened on this occasion. The label carries the key facts to whoever gives the dose.",
        ],
        visuals: ["records", "label"],
      },
    ],
    procedures: [
      {
        h: "Assign and document a BUD",
        steps: [
          "Record where the preparation was made: SCA or cleanroom suite.",
          "Record the starting components: all sterile, or any nonsterile.",
          "Record how sterility was achieved: aseptic processing, or terminal sterilization.",
          "Decide whether sterility testing is required or was done, and whether it passed.",
          "Set the storage condition: room temperature, refrigerator or freezer.",
          "Open the current chapter's BUD table for that category. Find the matching row and copy the limit with its source. {v}",
          "Find stability evidence for the exact drug, concentration, diluent and container. Write down the reference.",
          "Check the expiration date or BUD of every component.",
          "Choose the **earliest** of all these limits.",
          "Put the date, time and storage condition on the label, and complete the compounding record.",
          "Have a second qualified person check the date before release, as your SOP directs.",
        ],
      },
    ],
    mistakes: [
      { m: "Using the category maximum as the BUD every time", why: "The drug may break down long before the sterility limit is reached.", fix: "Look up stability first, then compare." },
      { m: "Giving a Category 2 date to a dose made in an SCA", why: "The room did not provide the protection that the longer date depends on.", fix: "Start every BUD decision with the location." },
      { m: "Extending a date by moving the bag to the refrigerator", why: "The time already spent at room temperature still counts.", fix: "Set the storage at the start and keep to it." },
      { m: "Treating immediate use as a shortcut", why: "It has its own list of conditions. Miss one and it does not apply.", fix: "Keep the full list of conditions where staff can see it. {v}" },
      { m: "Filling in the compounding record at the end of the day", why: "Memory fills gaps with what should have happened.", fix: "Record each step as you do it." },
    ],
    rules: {
      must: [
        "Each CSP gets a BUD no longer than the limit for its category and conditions. {v}",
        "Category 3 CSPs undergo sterility testing and meet additional requirements. {v}",
        "A BUD takes account of stability and container-closure as well as sterility.",
        "An MFR is created when the chapter calls for one, such as CSPs for more than one patient or CSPs made from nonsterile ingredients. {v}",
        "A CR is completed for the CSPs that the chapter lists. {v}",
        "Labels carry the elements required by the chapter and by your state. {v}",
      ],
      best: [
        "Build a BUD worksheet that forces the location question first.",
        "Keep a stability file with a dated reference for each common drug.",
        "Add the reason beside the date, for example “limited by stability”.",
        "Review MFRs whenever a manufacturer, container or diluent changes.",
      ],
    },
    roles: {
      Student: "Explain to a friend why a sterile bag can still be too old to use.",
      Technician: "Write the start time before you touch the first vial.",
      Pharmacist: "Be ready to show both the table row and the stability reference behind any date.",
    },
    quiz: [
      { q: "A dose is made in a PEC inside an SCA. Which category can it be?", a: ["Category 2", "Category 1", "Category 3", "Any, if refrigerated"], c: 1, r: "The location caps the category. Without a cleanroom suite, Category 1 is the limit." },
      { q: "The category allows a long date, but the drug is stable for a shorter time. Which do you use?", a: ["The category limit", "The average of the two", "The shorter stability limit", "Whichever the prescriber prefers"], c: 2, r: "Every limit has to be satisfied, so the earliest one sets the BUD." },
      { q: "Which record is the recipe that is reused each time?", a: ["Master formulation record", "Compounding record", "Cleaning log", "Certificate of analysis"], c: 0, r: "The MFR describes how the preparation should be made. The CR shows how this one was made." },
      { q: "What sets Category 3 apart?", a: ["It has no BUD limit", "It can be made in an SCA", "It is only for hazardous drugs", "It needs sterility testing and extra controls"], c: 3, r: "Longer dates carry more risk, so Category 3 adds sterility testing along with stricter garb, personnel and monitoring requirements." },
      { q: "Where should you get the actual day limit for a BUD?", a: ["A colleague's memory", "The current chapter's BUD table and your SOP", "An old poster on the wall", "The label on the last batch"], c: 1, r: "Limits have changed between editions. Read them from the current table every time, then check stability." },
    ],
  },
  {
    n: 5,
    title: "Prove it, then keep proving it",
    topic: "Gloved fingertip tests, media fills and environmental sampling",
    chapters: "USP <797>",
    objectives: [
      "Explain what each competency test measures.",
      "Take a gloved fingertip and thumb sample correctly.",
      "Describe a media fill, and why it copies your hardest real work.",
      "Say what to do when a result goes over an action level.",
    ],
    explain: [
      {
        h: "You cannot see contamination",
        p: [
          "A dose with bacteria in it can look perfectly clear. So <797> tests the people and the room directly, instead of trusting appearances.",
          "**Fingertip samples** test whether you can garb without contaminating your gloves. **Media fills** test whether you can compound without contaminating the product. **Surface and air samples** test whether the room is under control.",
        ],
        visuals: ["plates"],
      },
      {
        h: "A media fill is a dress rehearsal",
        p: [
          "You carry out a compounding procedure using a liquid that feeds bacteria in place of the drug. It is then incubated. **If it turns cloudy, germs got in.**",
          "Afterward, your gloves and the work surface are sampled as well. If any part fails, the whole aseptic assessment is repeated.",
        ],
        visuals: ["media"],
      },
      {
        h: "Sample the room while it is working",
        p: [
          "Air is sampled during real or simulated work, because an empty room always looks good. Surfaces are sampled at the **end** of work and before cleaning, so that you see the worst case.",
          "Results are counted as colony-forming units (CFU). Each ISO class has its own action level. This site does not print the numbers, because published summaries disagree with each other. Use the table in the chapter. {v}",
        ],
        visuals: ["sampling"],
      },
      {
        h: "A result over the action level starts an investigation",
        p: [
          "An excursion is information. The goal is to find the cause, fix it and show that the fix worked. Growing trends matter too, even when each result is still under the level.",
        ],
        visuals: ["loop"],
      },
    ],
    procedures: [
      {
        h: "Gloved fingertip and thumb sampling",
        steps: [
          "Label two agar plates on the **base**, not the lid: name, date, time, and left or right hand.",
          "Complete full hand hygiene and garbing, including sterile gloves.",
          "**Do not apply sterile IPA to the gloves just before sampling.** It can kill what you are trying to find and hide a real problem.",
          "Open one plate. Gently press each fingertip and then the thumb pad of one hand onto the agar. Roll slightly, and do not break the surface.",
          "Repeat with the other hand on the second plate.",
          "Close the plates. Discard the gloves, because agar residue feeds bacteria, and clean your hands.",
          "Incubate the plates upside down at the required temperature and time. {v}",
          "Count the colonies on both plates and **add them together**. Compare the total with the action level in the chapter. {v}",
          "Document the result, and repeat as often as the chapter requires for a first qualification. {v}",
        ],
      },
      {
        h: "Media fill test",
        steps: [
          "Choose a procedure that copies the most difficult and longest work you really do.",
          "Check the growth medium: in date, stored correctly, with its quality certificate on file.",
          "Garb as usual, and use the medium in place of the drug and diluent.",
          "Do every transfer without stopping, as you would on a normal day.",
          "Take gloved fingertip samples and a surface sample of the work area straight after. {v}",
          "Label the final containers and incubate them as the chapter directs. {v}",
          "Inspect for cloudiness or other growth. Any growth is a failure.",
          "Clean and disinfect the PEC to remove leftover medium.",
        ],
      },
    ],
    mistakes: [
      { m: "Spraying alcohol on gloves right before the fingertip test", why: "It hides contamination, so a poor technique looks like a pass.", fix: "Garb, then go straight to the plates." },
      { m: "Using an easy media fill for staff who make complex batches", why: "It proves a skill they do not need, and misses the one they do.", fix: "Match the test to the hardest real task." },
      { m: "Sampling surfaces right after cleaning", why: "You measure the disinfectant and not the work.", fix: "Sample at the end of compounding, before cleaning." },
      { m: "Repeating a failed test until it passes, with no review", why: "The cause is still there, and so is the risk to patients.", fix: "Find the cause, retrain, then repeat the full assessment." },
      { m: "Judging each hand separately", why: "The action level applies to both hands together, so splitting them can hide a failure.", fix: "Add left and right, then compare." },
    ],
    rules: {
      must: [
        "Compounders pass garbing, gloved fingertip and media fill assessments before they compound independently, and again at set intervals. Category 3 work is tested more often. {v}",
        "Fingertip action levels apply to the total from both hands.",
        "Media fill is followed by gloved fingertip and surface sampling. A failure in any part means repeating the assessment.",
        "Viable air and surface sampling is done at the required frequency, and more often for Category 3. {v}",
        "Results over an action level lead to a documented cause review and corrective action, with identification of the organism where required. {v}",
        "Training and competency records are kept for the required period. {v}",
      ],
      best: [
        "Plot results over time by location. A trend is an early warning.",
        "Mark sample sites on a room map so that every round tests the same places.",
        "Set internal alert points below the official action levels.",
        "Handle failures as coaching. People hide problems when they fear blame.",
      ],
    },
    roles: {
      Student: "Match each test to its question: hands, technique, or room?",
      Technician: "Ask to see your own results and trends, not only pass or fail.",
      Pharmacist: "Decide in advance what happens to stock on the shelf when a result comes back high.",
    },
    quiz: [
      { q: "Why must you avoid sterile IPA on gloves just before a fingertip sample?", a: ["It melts the agar", "It can hide contamination and give a false pass", "It makes the gloves slippery", "It changes the plate label"], c: 1, r: "The test asks how clean your garbing left the gloves. Alcohol removes the evidence." },
      { q: "A media fill container turns cloudy during incubation. What does it mean?", a: ["Microbes grew, so the test failed", "The medium is working and the test passed", "The container was shaken", "It was incubated for too long, so ignore it"], c: 0, r: "Cloudiness shows growth. Germs entered during the simulated compounding." },
      { q: "When is the best time to take a surface sample?", a: ["Right after disinfecting", "Before anyone arrives", "Any time the room is empty", "At the end of compounding, before cleaning"], c: 3, r: "Sampling after work and before cleaning shows the conditions your products really met." },
      { q: "The left plate has some colonies and the right plate has none. How do you judge the result?", a: ["Pass the right hand and retest the left", "Use the average", "Add both hands, then compare with the action level", "Ignore the higher plate"], c: 2, r: "The action level is for the total of both hands together." },
      { q: "A surface result is over the action level. What is the best response?", a: ["Clean again and move on", "Find the cause, correct it, resample and document", "Wait for the next scheduled sample", "Resample until one passes"], c: 1, r: "Investigation plus evidence that the fix worked closes the loop. A single repeat sample does not explain anything." },
    ],
  },
  {
    n: 6,
    title: "Contain, clean, respond",
    topic: "USP <800> workflow: CSTDs, deactivation, decontamination and spills",
    chapters: "USP <800> with <797>",
    objectives: [
      "Follow a hazardous drug from receiving to waste and name the control at each point.",
      "Explain what a CSTD does and does not do.",
      "Put deactivation, decontamination, cleaning and disinfection in the right order.",
      "Respond to a small spill in a safe sequence, and know when to call for help.",
    ],
    explain: [
      {
        h: "Three layers stand between you and the drug",
        p: [
          "Hazardous drugs can harm the people who handle them through skin contact, breathing or accidental swallowing. Often there is nothing to see or smell.",
          "USP <800> stacks protection: the **negative-pressure room**, then the **vented C-PEC**, then a **closed system transfer device (CSTD)** at the vial. PPE is your last layer and never your only one.",
        ],
        visuals: ["layers"],
      },
      {
        h: "What a CSTD does",
        p: [
          "A CSTD seals the connection between vial, syringe and bag, so that vapor and droplets stay inside and germs stay out.",
          "The wording in <800> matters. CSTDs **should** be used when compounding HDs. They **must** be used when giving antineoplastic HDs, if the dosage form allows. A CSTD is an addition to the C-PEC, not a replacement for it.",
        ],
        visuals: ["cstd"],
      },
      {
        h: "Four steps, one order",
        p: [
          "**Deactivate** to make the drug inactive. **Decontaminate** to lift away residue. **Clean** to remove soil. **Disinfect** to kill microbes. Disinfection comes last, because disinfectants work poorly on dirty surfaces.",
          "No single product deactivates every hazardous drug, which is why the physical wipe-away step matters so much. Products and contact times come from the label and your SOP.",
        ],
        visuals: ["ddcd"],
      },
      {
        h: "Spills: protect people first",
        p: [
          "Slow down for a moment before you clean. Most exposures happen when someone rushes in without PPE.",
        ],
        visuals: ["spill"],
      },
    ],
    procedures: [
      {
        h: "Compound a sterile hazardous drug",
        steps: [
          "Check the drug against your facility's hazardous drug list, and read the handling instructions.",
          "Confirm that the C-SEC is negative and that the C-PEC is running without alarms.",
          "Put on full HD PPE (Module 2).",
          "Place a plastic-backed preparation mat in the C-PEC if your SOP uses one. Bring in only what you need for this dose.",
          "Disinfect the critical sites and let them dry. Attach the CSTD according to its instructions.",
          "Withdraw and transfer without pressurizing the vial.",
          "Prime IV tubing with plain fluid before you add the HD, or prime inside the C-PEC.",
          "Wipe the outside of the finished container before it leaves the C-PEC. Label it as hazardous and place it in a sealed transport bag.",
          "Remove the outer gloves in the C-PEC. Discard all waste in the correct HD stream.",
        ],
      },
      {
        h: "Deactivate, decontaminate, clean, disinfect",
        steps: [
          "Wear HD PPE that also resists the chemicals you are using.",
          "**Deactivate:** wet a wipe with your approved oxidizer, such as peroxide or hypochlorite. Wipe from cleanest to dirtiest area and keep the surface wet for the label contact time.",
          "**Decontaminate:** use a fresh wipe with an approved agent to lift the residue. If you used hypochlorite, neutralize or rinse it, because it corrodes steel.",
          "**Clean:** use a germicidal detergent to remove soil.",
          "**Disinfect:** for sterile areas, apply an EPA-registered disinfectant or sterile 70% IPA and let it dry.",
          "Fold each wipe to a clean face and never go back over a finished area. Wet the wipe rather than spraying, so that residue does not become airborne.",
          "Discard all wipes as HD waste and complete the log.",
        ],
      },
      {
        h: "Respond to a small HD spill",
        note: "Trained staff only. For a large spill, or one your kit cannot handle, leave, isolate the area and call your emergency contact.",
        steps: [
          "**Alert** the people nearby. If anyone was splashed, start first aid now: remove contaminated clothing and wash skin with soap and water, or flush eyes at the eyewash.",
          "**Isolate** the area with a warning sign, and keep others out.",
          "**Protect yourself.** Open the spill kit and put on the PPE, including the respirator your SOP and training call for.",
          "**Contain** liquid with absorbent pads, starting at the outer edge. Cover powder with damp absorbent so that it does not become airborne.",
          "**Collect** broken glass with a scoop, never by hand, and put it in an HD sharps container.",
          "**Clean** the area from the outer edge to the center, through deactivation, decontamination and cleaning.",
          "**Dispose** of everything as hazardous waste under your facility's rules.",
          "**Wash** with soap and water after removing PPE.",
          "**Document** the spill and any exposure, arrange medical follow-up for anyone exposed, and replace the kit.",
        ],
      },
    ],
    mistakes: [
      { m: "Relying on a CSTD outside the C-PEC", why: "Performance varies between devices and drugs, so it cannot be the only barrier.", fix: "Use both together." },
      { m: "Going straight to alcohol on an HD surface", why: "Alcohol disinfects but does not deactivate the drug, and wiping can spread residue.", fix: "Follow all four steps in order." },
      { m: "Spraying cleaner directly onto residue", why: "The spray can launch drug particles into the air.", fix: "Apply the product to the wipe." },
      { m: "Wiping a spill from the center outward", why: "You drag the highest concentration across clean floor.", fix: "Work from the outer edge to the center." },
      { m: "Putting HD waste in regular trash or sharps", why: "It exposes housekeeping and waste staff, who have no idea it is there.", fix: "Use the labeled HD containers." },
    ],
    rules: {
      must: [
        "The facility keeps a list of the hazardous drugs it handles, based on the NIOSH list, and reviews it at the required interval. {v}",
        "A designated person oversees the program, and staff are trained and assessed before they handle HDs. {v}",
        "CSTDs are used when **administering** antineoplastic HDs, when the dosage form allows.",
        "A CSTD is not used in place of a C-PEC for compounding. {v}",
        "Written procedures cover deactivation, decontamination and cleaning, plus disinfection for sterile compounding areas.",
        "Spills are contained and cleaned at once by qualified staff in appropriate PPE, and documented. {v}",
        "Spill kits are available wherever HDs are handled. {v}",
      ],
      best: [
        "Use a CSTD for **compounding** HDs. The chapter says “should”, so this is a recommendation.",
        "Do wipe sampling for HD residue at the start and then regularly. The chapter recommends it but sets no safe limit. {v}",
        "Run a spill drill with colored water.",
        "Post the four steps, with your approved products and contact times, beside the C-PEC.",
        "Offer medical surveillance to staff who handle HDs. {v}",
      ],
    },
    roles: {
      Student: "Practice saying the four steps in order until it is automatic.",
      Technician: "Know where the nearest spill kit and eyewash are before you start.",
      Pharmacist: "Check that each product on your list is approved for that surface and drug.",
    },
    quiz: [
      { q: "What is the correct order?", a: ["Clean, disinfect, deactivate, decontaminate", "Disinfect, clean, decontaminate, deactivate", "Decontaminate, disinfect, clean, deactivate", "Deactivate, decontaminate, clean, disinfect"], c: 3, r: "Deal with the drug first, then the soil, then the microbes. Disinfectants need a clean surface to work." },
      { q: "In USP <800>, when is a CSTD a “must”?", a: ["When administering antineoplastic HDs, if the dosage form allows", "For every nonhazardous dose", "Only when storing HDs", "Never"], c: 0, r: "The chapter says CSTDs must be used for administration of antineoplastics when the dosage form allows, and should be used for compounding." },
      { q: "A vial breaks in the C-SEC. What comes first?", a: ["Pick up the glass", "Wipe it up quickly with alcohol", "Alert others, help anyone exposed and isolate the area", "Finish the dose you are making"], c: 2, r: "People first. Warn, help and isolate, then put on PPE before you touch anything." },
      { q: "Why wet the wipe instead of spraying the surface?", a: ["It uses less paper", "Spraying can make residue airborne", "It dries faster", "Sprays are not sterile"], c: 1, r: "Spray droplets can lift drug residue into the air, where you can breathe it in." },
      { q: "Your site uses CSTDs for all compounding. Can you now compound HDs outside the C-PEC?", a: ["No, because the CSTD adds to the C-PEC and does not replace it", "Yes, because the system is closed", "Yes, if you wear two pairs of gloves", "Only for small volumes"], c: 0, r: "There is no certainty that every CSTD performs well with every drug, so it is one layer in a stack." },
    ],
  },
];
