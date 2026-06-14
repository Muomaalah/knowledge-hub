/* Quiz questions adopted from NotebookLM for water (max quantity). Merge-style. */
window.NLM_QUIZ = Object.assign(window.NLM_QUIZ || {}, {
  "water.bursts": [
    {
      "prompt": "According to AWWA C651-14 standards, which category of repair describes a situation where a leak clamp is installed on a fully charged pipe while maintaining positive pressure?",
      "options": [
        "Category 1",
        "Category 2",
        "Category 3",
        "Category 4"
      ],
      "correctIndex": 0,
      "explanation": "This category applies to controlled repairs where positive pressure prevents groundwater from entering the pipe, thus requiring no bacteriological sampling.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "What is the recommended minimum scouring velocity when flushing a water main that has been depressurized for repairs?",
      "options": [
        "$1.5\\text{ fps}$",
        "$3.0\\text{ fps}$",
        "$5.0\\text{ fps}$",
        "$10.0\\text{ fps}$"
      ],
      "correctIndex": 1,
      "explanation": "This velocity, equivalent to approximately $0.91\\text{ m/s}$, is the standard requirement to effectively scour out debris and contaminants introduced during an uncontrolled break.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "What concentration of chlorine solution is specified for spraying or swabbing the interior surfaces of existing pipes and repair materials?",
      "options": [
        "$0.1\\%$",
        "$1\\%$",
        "$5\\%$",
        "$10\\%$"
      ],
      "correctIndex": 1,
      "explanation": "A $1\\%$ solution (approximately $10,000\\text{ mg/L}$) is the standard concentration for localized disinfection of fittings, tools, and pipe interiors before assembly.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "Why is air testing specifically NOT recommended for use in water distribution pipelines?",
      "options": [
        "Air molecules are too small to detect leaks",
        "Additional safety precautions are required due to the hazards of compressed gas",
        "Air reacts with PVC pipe causing it to become brittle",
        "Air cannot accurately measure the scouring velocity"
      ],
      "correctIndex": 1,
      "explanation": "Compressed air stores significantly more energy than water, making a pipe failure during testing much more dangerous and potentially explosive.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "In the allowable leakage formula $L = \\frac{S \\cdot D \\cdot P^{1/2}}{148,000}$, what does the variable $P$ represent?",
      "options": [
        "The pipe material coefficient",
        "The test pressure in $\\text{psig}$",
        "The total volume of the pipe segment",
        "The number of joints in the segment"
      ],
      "correctIndex": 1,
      "explanation": "The allowable leakage is proportional to the square root of the average test pressure maintained during the evaluation period.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "Which of the following is considered a primary cause of bursts in otherwise structurally sound water mains?",
      "options": [
        "Low system pressure",
        "Improper installation",
        "Use of cement-mortar linings",
        "Presence of a disinfectant residual"
      ],
      "correctIndex": 1,
      "explanation": "Research indicates that even healthy pipes often fail due to errors in bedding, jointing, or installation techniques.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "To prevent contamination during a repair, how far should a trench be dewatered before a shutdown occurs?",
      "options": [
        "To the level of the pipe crown",
        "Below the pipe invert",
        "To the ground surface level",
        "At least 5 feet away from the repair site"
      ],
      "correctIndex": 1,
      "explanation": "Dewatering below the bottom of the pipe (the invert) ensures that no trench water can enter the main once it is depressurized and opened.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "What is the primary purpose of pressure management in a water distribution system regarding Non-Revenue Water (NRW)?",
      "options": [
        "To increase the registration accuracy of old water meters",
        "To reduce the volume of water lost through existing leaks and decrease the frequency of new bursts",
        "To ensure that fire hydrants have the highest possible discharge velocity",
        "To prevent the formation of biofilm in the pipe network"
      ],
      "correctIndex": 1,
      "explanation": "Lowering excess pressure reduces the stress on aging infrastructure and decreases the flow rate through any holes or cracks in the system.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "For Category 3 uncontrolled breaks, what additional requirement must be met before returning the main to service if contamination is suspected?",
      "options": [
        "Issuance of a boil water advisory and bacteriological sampling",
        "Installation of an automatic flushing valve",
        "Reduction of the chlorine residual to zero",
        "Immediate backfilling with foreign materials before testing"
      ],
      "correctIndex": 0,
      "explanation": "High-risk situations where debris or trench water entered the pipe necessitate testing and public notification to ensure safety.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "What specific advice should be given to customers in the impacted area after a depressurized repair is completed?",
      "options": [
        "Discontinue use of all water filters",
        "Flush internal plumbing until the water is clear",
        "Boil all water for exactly 5 minutes",
        "Avoid using hot water for 48 hours"
      ],
      "correctIndex": 1,
      "explanation": "This ensures that any air or sediment introduced during the street repair is cleared from the building's private lines before consumption.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "A maintenance crew is repairing a $160\\text{ mm}$ HDPE pipeline that has suffered extensive damage. According to international best practices, what is the specific requirement for using mechanical couplings on this material to prevent joint pull-out over time?",
      "options": [
        "The use of backing flanges and structural flex restraints electro-fused to the pipe ends.",
        "Applying a high-torque stainless steel wide-range coupling with static deflection.",
        "Installing a standard mechanical joint (MJ) adapter with wedge-action restraint rings.",
        "Utilizing a split-sleeve coupling with a compressed elastomeric gasket and no external restraint."
      ],
      "correctIndex": 0,
      "explanation": "HDPE is subject to creep, which causes standard mechanical joints to lose compression and grip; therefore, fused restraints are required to maintain joint integrity.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "A $40\\text{ mm}$ uPVC pipe has suffered a brittle failure. Following the GWCL Standard Operating Procedure, if the damaged section to be removed is $200\\text{ mm}$ long, what is the required length of the new pipe segment to be cut?",
      "options": [
        "$320\\text{ mm}$",
        "$260\\text{ mm}$",
        "$350\\text{ mm}$",
        "$240\\text{ mm}$"
      ],
      "correctIndex": 0,
      "explanation": "For uPVC with $D < 50\\text{ mm}$, the procedure requires cutting the new pipe to the length of the damaged section plus $3D$ ($200 + 3 \\times 40 = 320$).",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "In a scenario where a rigid metallic pipe has suffered a complete circumferential break due to significant ground movement, why is an openable split-sleeve coupling with dynamic deflection preferred over a rigid coupling solution?",
      "options": [
        "It allows the pipe to deflect angularly post-installation to absorb ongoing forces.",
        "It converts the repair into a permanent 'static' joint that resists all future movement.",
        "It allows for installation on already deflected pipes but becomes rigid once the bolts are torqued.",
        "It eliminates the need for dewatering the trench and disinfecting the repair site."
      ],
      "correctIndex": 0,
      "explanation": "Dynamic deflection allows the repair to remain flexible during service, preventing future breaks caused by the same ground forces that caused the original failure.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "When repairing a burst on an Asbestos Cement (AC) pipe, the GWCL SOP recommends breaking the joints of the damaged pipe to remove the entire length. What is the primary safety concern highlighted when performing this specific task?",
      "options": [
        "Hazmat precautions must be taken into consideration due to the nature of the material.",
        "The risk of water hammer is significantly higher when breaking joints on AC pipes compared to PVC.",
        "AC pipes are highly conductive, posing an electrocution risk to the mobilization team.",
        "The chemical interaction between AC and chlorine creates toxic off-gassing during disinfection."
      ],
      "correctIndex": 0,
      "explanation": "The source materials specifically note that AC pipe repairs require painstaking attention to detail and hazmat precautions due to the health risks of asbestos.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "According to the 8-step general procedure for repairing a burst pipe, which action immediately follows 'Detection of pipe failure' and precedes 'Site preparation'?",
      "options": [
        "Notification of interruption in water supply and related issues.",
        "Selecting the appropriate method and materials for repair.",
        "Mapping and recording of repairs using GIS software.",
        "Mobilization of the distribution team and support equipment."
      ],
      "correctIndex": 0,
      "explanation": "The SOP dictates that once the failure is detected and inspected, management and customers must be notified before physical site preparation like excavation begins.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "A $100\\text{ mm}$ HDPE pipe has a small pinhole leak. According to the repair procedures for HDPE, what is the correct action if the diameter $D$ is $100\\text{ mm}$?",
      "options": [
        "Place a centralized clamp on the opening, using insertion rubber if necessary.",
        "Cut out the section and replace it with two compression joints.",
        "Perform a butt-weld of the damaged segment after heating the pipe ends.",
        "Apply a patch and weld a steel plate over the pinhole."
      ],
      "correctIndex": 0,
      "explanation": "The HDPE repair table specifies that for a pinhole where $D \\ge 63\\text{ mm}$, a clamp is the appropriate action.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "During the recording of a repair in the GIS software, a technician must distinguish between the 'Nature of fault' and 'Cause of burst/leak'. Which of the following would be categorized as a 'Cause'?",
      "options": [
        "Water hammer",
        "Circumferential failure",
        "Longitudinal split",
        "Pinhole leak"
      ],
      "correctIndex": 0,
      "explanation": "Water hammer is an external operational force that leads to a burst, making it a cause rather than a description of the resulting damage.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "Under what condition does the Iowa Main Break and Depressurization Guidance suggest that a boil water or bottled water advisory is 'typically not warranted' for a main break?",
      "options": [
        "When the repair site is secured and the trench is dewatered before the main is depressurized by shutdown.",
        "When an uncontrolled pipe blowout occurs and the system loses all pressure before the site can be secured.",
        "When the repair involves cutting out a section of pipe without maintaining a safe dewatering system.",
        "When the break is categorized as a Category 3 uncontrolled break with a likelihood of water contamination."
      ],
      "correctIndex": 0,
      "explanation": "If positive pressure is maintained until the site is clean and the pipe is exposed, the risk of contamination is minimized, making an advisory unnecessary unless a high-hazard business is nearby.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "A steel pipe has a large longitudinal crack that cannot be effectively sealed with a clamp. To return the line to $100\\%$ service capacity, what is the procedural requirement after welding a plate over the hole?",
      "options": [
        "Coat the repaired area with anti-rust paint.",
        "Install an encapsulation sleeve over the welded plate.",
        "Perform a hydrostatic test for $24\\text{ hours}$ to allow air to dissolve.",
        "Apply a polyethylene encasement to the entire length of the steel main."
      ],
      "correctIndex": 0,
      "explanation": "The steel repair table explicitly requires an anti-rust coating following a patch-and-weld repair to prevent secondary corrosion at the weld site.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    },
    {
      "prompt": "The relationship between pressure and leakage is critical for NRW reduction. According to BERMAD, what is the primary benefit of lowering and well-regulating system pressure?",
      "options": [
        "It reduces stress on pipes, decreasing burst frequency and extending infrastructure lifespan.",
        "It ensures that water meters can register flows even during very low demand periods.",
        "It allows for the use of static deflection couplings instead of dynamic ones.",
        "It eliminates the need for District Metered Areas (DMAs)."
      ],
      "correctIndex": 0,
      "explanation": "Lowering pressure reduces the physical forces acting on pipe walls, which directly leads to fewer failures and lower water loss from existing leaks.",
      "subjectId": "water",
      "sectionId": "bursts",
      "sectionName": "Bursts & Leakages"
    }
  ],
  "water.pipelaying": [
    {
      "prompt": "According to the GWCL guidelines, what is the maximum amount of time a trench should remain open to prevent cave-ins and re-excavation costs?",
      "options": [
        "One day",
        "Two days",
        "Five days",
        "One week"
      ],
      "correctIndex": 1,
      "explanation": "The standard operating procedure states that trenches shall not be opened for more than two days in advance to avoid cave-ins.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When calculating the minimum width of a trench for pipeline installation, what factor must be added to the pipe diameter ($D$)?",
      "options": [
        "$0.2$m",
        "$0.4$m",
        "$0.6$m",
        "$1.0$m"
      ],
      "correctIndex": 1,
      "explanation": "The guidelines specify that the width shall not be less than the pipe diameter plus $0.4$m to allow for proper side-fill compaction.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the required sand bedding thickness and cover for a pipeline laid in rocky ground conditions?",
      "options": [
        "100mm bed and 300mm cover",
        "300mm bed and 300mm cover",
        "200mm bed and 200mm cover",
        "150mm bed and 450mm cover"
      ],
      "correctIndex": 1,
      "explanation": "Rocky ground requires a thicker sand bed of 300mm to protect the pipe from sharp edges, along with 300mm of cover.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "How should pipes of different diameters and pressure ratings be stacked during storage to ensure safety?",
      "options": [
        "Smaller diameters and lower ratings at the bottom",
        "Larger diameters and higher ratings at the bottom",
        "Alternative layering of large and small diameters",
        "High-Density Polyethylene (HDPE) always at the bottom"
      ],
      "correctIndex": 1,
      "explanation": "The most stable configuration involves placing the heaviest and strongest pipes at the base to support the load of the stack.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "Which of the following is a prohibited practice when handling and transporting pipes at a job site?",
      "options": [
        "Dragging the pipes along the ground",
        "Using webbing slings for lifting",
        "Securing pipes with wooden battens",
        "Placing larger diameter pipes at the bottom of the load"
      ],
      "correctIndex": 0,
      "explanation": "The manual explicitly states that pipes shall never be dragged along the ground or road to prevent surface damage and structural weakening.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the maximum allowed stack height for pipes in a storage yard?",
      "options": [
        "1 meter",
        "2 meters",
        "3 meters",
        "4 meters"
      ],
      "correctIndex": 1,
      "explanation": "The GWCL standard operating procedure limits the maximum stack height to 2 meters to prevent instability and excessive loading on bottom pipes.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "In what direction should the bell (socket) end of the pipe be placed during installation?",
      "options": [
        "Away from the direction of work",
        "Towards the direction of work",
        "Alternating directions for each section",
        "It depends on the slope of the trench"
      ],
      "correctIndex": 1,
      "explanation": "The spigot end enters the bell end of the previously laid section; therefore, the next bell must face forward to receive the following pipe.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When installing concrete thrust blocks, what is the critical requirement for the pouring process?",
      "options": [
        "They must be cast in-situ against undisturbed soil",
        "They must be pre-cast in a factory for quality control",
        "They should be separated from the pipe by a plastic membrane",
        "They must be reinforced with steel rebar for all pipe sizes"
      ],
      "correctIndex": 0,
      "explanation": "Thrust blocks rely on the bearing capacity of the soil to resist movement; therefore, they must be poured directly against the native, undisturbed trench wall.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "During the backfilling process, what is the maximum thickness allowed for each compacted layer above the initial sand cover?",
      "options": [
        "50mm to 75mm",
        "100mm to 150mm",
        "200mm to 300mm",
        "500mm"
      ],
      "correctIndex": 1,
      "explanation": "The SOP specifies filling the remainder of the trench in layers of 100mm to 150mm, with each layer being thoroughly compacted.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the first step in the seven-phase butt welding process for High-Density Polyethylene (HDPE) pipes?",
      "options": [
        "Trimming of the pipe ends",
        "Alignment of the pipe",
        "Cold matching of the pipes",
        "Cleaning of surfaces"
      ],
      "correctIndex": 1,
      "explanation": "According to the GWCL 'phases of Butt welding' diagram, the first step is the proper alignment of the pipe sections.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "If a pipeline is being installed and an HDPE section needs to be joined to an existing PVC section using mechanical couplings, what additional component is required to prevent 'joint pull-out'?",
      "options": [
        "Epoxy adhesive",
        "Structural flex restraints electro-fused to the pipe",
        "Lead-based caulking",
        "Wait for thermal expansion to seal the gap"
      ],
      "correctIndex": 1,
      "explanation": "Because HDPE is subject to creep, standard mechanical joints lose grip; structural flex restraints are required on both sides to prevent the pipe from pulling out.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "A contractor is storing socketed pipes in a stack. What is the correct way to arrange the sockets according to industry best practices?",
      "options": [
        "All sockets facing the same direction",
        "Sockets placed alternatively (alternating ends)",
        "Sockets nested inside the spigots of the pipe below",
        "Sockets resting directly on the ground"
      ],
      "correctIndex": 1,
      "explanation": "Alternating the socket positions ensures the stack remains level and prevents the wider sockets from carrying the full weight of the pipes.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the maximum duration that HDPE or PVC pipes should be stored under direct sunlight without a protective cover?",
      "options": [
        "Two weeks",
        "Two months",
        "Six months",
        "One year"
      ],
      "correctIndex": 1,
      "explanation": "Pipes shall not be stored under direct sunlight for more than two months; after this, a protective net or tarpaulin is required.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "For a New Service Connection (NSC), what is the minimum required distance that must be maintained from an existing tapping point on the main distribution line?",
      "options": [
        "$0.5$m",
        "1m",
        "2m",
        "5m"
      ],
      "correctIndex": 2,
      "explanation": "The operating procedure for road crossings and new connections specifies maintaining a minimum distance of 2m from existing tapping points.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When backfilling a trench that is located within a road right-of-way, what is the governing requirement for final compaction?",
      "options": [
        "It must meet the compaction requirements of the road agency concerned",
        "It only needs to be hand-tamped until firm",
        "It must be saturated with water to achieve 'self-compaction'",
        "It follows the same standards as a trench in an open field"
      ],
      "correctIndex": 0,
      "explanation": "Roadways require higher compaction to prevent surface sinking; therefore, the local road agency's standards override general utility standards.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the maximum permissible shelf life for the rubber gaskets/seals used in pipe joints?",
      "options": [
        "1 year",
        "3 years",
        "5 years",
        "Indefinite, as long as they are kept in the original packaging"
      ],
      "correctIndex": 1,
      "explanation": "The GWCL SOP specifies that the maximum shelf life of seals is 3 years to ensure they maintain the necessary elasticity.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When lowering a large diameter pipe into a trench using mechanical equipment, where should the sling be attached?",
      "options": [
        "At the bell end",
        "At both ends simultaneously",
        "In the middle of the pipe length",
        "Around the spigot only"
      ],
      "correctIndex": 2,
      "explanation": "The procedure specifies that for machine-lowered pipes, the sling should be attached in the middle to maintain balance.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "Which material is strictly prohibited from being used as backfill material in any pipeline trench?",
      "options": [
        "Asphalt and concrete debris",
        "Silty sand",
        "Selected soil from the original excavation",
        "Imported river sand"
      ],
      "correctIndex": 0,
      "explanation": "All asphalt and concrete debris from road cutting shall not be used as backfill because their sharp edges and lack of compaction potential can damage the pipe.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "What is the primary function of sand bedding for a 'flexible' pipe like HDPE or PVC?",
      "options": [
        "To prevent the pipe from floating in groundwater",
        "To resist the deflection of the pipe due to external loads",
        "To provide a nutrient source for biofilm growth",
        "To act as a secondary filter for the drinking water"
      ],
      "correctIndex": 1,
      "explanation": "For flexible pipe, the bedding sand provides lateral and vertical support that helps the pipe resist squashing or 'deflecting' under the weight of the soil and traffic.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "According to the pipe laying guidelines, what should be done with the open ends of installed pipes at the end of the work day?",
      "options": [
        "They should be left open to allow for ventilation",
        "They shall be plugged and secured",
        "They should be covered with a loose plastic sheet",
        "They must be immediately joined to the next section"
      ],
      "correctIndex": 1,
      "explanation": "The manual requires that open ends be plugged to prevent the entry of animals, dirt, and foreign materials.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "A crew is excavating a trench for a new pipeline with an outside diameter ($D$) of $315\\text{ mm}$. According to the GWCL Standard Operating Procedures, what is the minimum required trench width to ensure adequate space for side-fill compaction?",
      "options": [
        "0.715 meters",
        "0.315 meters",
        "1.315 meters",
        "0.400 meters"
      ],
      "correctIndex": 0,
      "explanation": "The standard specifies that trench width shall not be less than the pipe diameter plus $0.4\\text{ m}$ ($D + 0.4\\text{ m}$) to allow for proper side-fill compaction.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "During the butt-welding process for High-Density Polyethylene (HDPE) pipes, a technician notices the pipe ends are not perfectly aligned after the trimming phase. Which specific phase of the seven-step fusion process must be performed to correct this before the heating elements are applied?",
      "options": [
        "Cold matching",
        "Fusion of surfaces",
        "Checks of weld seam",
        "Trimming of surfaces"
      ],
      "correctIndex": 0,
      "explanation": "Cold matching is the third phase of butt-welding, occurring after trimming, and ensures the pipe ends are properly aligned before fusion.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "An engineer is designing a stream crossing for a shallow ditch. According to the guidelines, if the pipe must have a minimum cover of $1000\\text{ mm}$ from the lowest profile grade, what additional protection is specifically mandated for the HDPE pipe?",
      "options": [
        "A protective HDPE sleeve",
        "Concrete encasement",
        "A $300\\text{ mm}$ sand bed cover",
        "Magnesium inoculant wrap"
      ],
      "correctIndex": 0,
      "explanation": "The source material explicitly states that for stream crossings, an appropriate size HDPE sleeve shall be provided to protect the pipe.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "Calculate the pressure thrust ($F_{p}$) generated at a dead end for a pipe with an outside diameter ($D$) of $10\\text{ inches}$ operating at an internal pressure ($P$) of $100\\text{ psi}$. Use the formula $F_{p} = \\frac{\\pi D^{2} P}{4}$.",
      "options": [
        "7,854 lbs",
        "31,416 lbs",
        "1,000 lbs",
        "3,142 lbs"
      ],
      "correctIndex": 0,
      "explanation": "Using the formula: $F_{p} = (3.14159 \\times 10^{2} \\times 100) / 4 = (3.14159 \\times 10000) / 4 = 7853.98$ lbs.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "A contractor is preparing to backfill a trench in a rocky area. According to the Sand Bedding standards, what is the required thickness of the sand bed and the subsequent cover before using native soil?",
      "options": [
        "300 mm bed and 300 mm cover",
        "100 mm bed and 300 mm cover",
        "100 mm bed and 100 mm cover",
        "500 mm bed and 500 mm cover"
      ],
      "correctIndex": 0,
      "explanation": "For rocky grounds, the specification requires a sand bed thickness of $300\\text{ mm}$ and a sand cover of $300\\text{ mm}$.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When installing thrust blocks at a fitting where the pipe direction changes, which construction method is strictly prohibited by the GWCL guidelines?",
      "options": [
        "Using pre-cast concrete blocks",
        "Pouring against undisturbed soil",
        "Using C15 grade mass concrete",
        "Dewatering the trench before pouring"
      ],
      "correctIndex": 0,
      "explanation": "The source explicitly states that concrete thrust blocks shall be cast in-situ and that 'pre-cast blocks are not allowed'.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "A shipment of HDPE pipes has been delivered to a job site in a tropical region. If the pipes cannot be installed immediately and must be stored in direct sunlight, what is the maximum duration they can remain uncovered before a protective tarpaulin is required?",
      "options": [
        "Two months",
        "Six months",
        "Three years",
        "Two weeks"
      ],
      "correctIndex": 0,
      "explanation": "The storage guidelines state that pipes shall not be stored under direct sunlight for more than two months without a protective net or tarpaulin.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "During backfilling of a trench located within a road right-of-way, the remainder of the trench (after the initial sand cover) must be filled in layers of what thickness?",
      "options": [
        "100 mm to 150 mm",
        "300 mm to 500 mm",
        "Exactly 1000 mm",
        "50 mm or less"
      ],
      "correctIndex": 0,
      "explanation": "The SOP for backfilling and compaction specifies that additional layers shall be filled in $100\\text{ mm}$ to $150\\text{ mm}$ thick increments, with each layer thoroughly compacted.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "A $200\\text{ mm}$ Ductile Iron pipe is being laid around a curve. According to the Permissible Angular Laying Deflection table, what is the maximum degree of deflection allowed per joint for this specific pipe size?",
      "options": [
        "4 degrees",
        "5 degrees",
        "1 degree",
        "2 degrees"
      ],
      "correctIndex": 0,
      "explanation": "According to the table for Ductile Iron pipe material, pipe sizes between $200\\text{--}300\\text{ mm}$ have an allowable deflection of $4^{\\circ}$.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "When handling pipes at the job site, which practice is specifically identified as a method to prevent contamination of the newly laid sections?",
      "options": [
        "Placing the bell end towards the direction of work",
        "Dragging pipes along the road to remove surface dirt",
        "Nesting smaller pipes inside larger ones for transport",
        "Stacking pipes to a height of at least 4 meters"
      ],
      "correctIndex": 0,
      "explanation": "The manual states the bell end shall be placed towards the direction of work so that the spigot end enters the previously laid (and presumably clean) section.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "According to the Plastics Pipe Institute, what is a critical safety risk when using temporary de-watering lines after a hydrostatic test?",
      "options": [
        "Violent movement or rupture due to pressure surges",
        "Excessive sand infiltration into the de-watering pump",
        "Thermal expansion of the temporary lines",
        "Incompatibility with local storm sewer permit requirements"
      ],
      "correctIndex": 0,
      "explanation": "The text warns that sudden pressure variations during de-watering can cause movement, rupture, or de-coupling of lines, which has killed workers.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    },
    {
      "prompt": "In a scenario where a technician is performing a repair on an HDPE line using mechanical couplings, what additional component is required to prevent joint pull-out due to the viscoelastic property of 'creep'?",
      "options": [
        "Electro-fused structural flex restraints",
        "Additional layers of sand bedding",
        "A Reduced-Pressure Zone (RPZ) device",
        "Magnesium inoculant gaskets"
      ],
      "correctIndex": 0,
      "explanation": "The International Best Practices text states that mechanical repairs on HDPE require backing flanges and structural flex restraints electro-fused to the pipe ends to prevent pull-out.",
      "subjectId": "water",
      "sectionId": "pipelaying",
      "sectionName": "Pipe Laying & Excavation"
    }
  ],
  "water.pressure": [
    {
      "prompt": "According to the AWWA standard for Ductile Iron and PVC pipe installation, what is the minimum duration required for a hydrostatic pressure test?",
      "options": [
        "2 hours",
        "30 minutes",
        "4 hours",
        "12 hours"
      ],
      "correctIndex": 0,
      "explanation": "This time frame is the industry standard for ensuring that any slow leaks or joint defects have sufficient time to manifest under sustained pressure.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "When preparing a pipeline for testing, why must a section consisting of cement-mortar lined or concrete pipe be filled with water 24 hours in advance?",
      "options": [
        "To allow for water absorption by the pipe lining",
        "To increase the temperature of the pipe walls",
        "To prevent the pipe from floating in the trench",
        "To chemically disinfect the interior surface"
      ],
      "correctIndex": 0,
      "explanation": "Absorbent materials will take in water initially, which could be mistaken for a leak if the test begins before the material is fully saturated.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "During the filling of a new water main, what is the recommended maximum velocity of the water to prevent trapped air and surge pressures?",
      "options": [
        "$1.0\\text{ ft/s}$",
        "$3.0\\text{ ft/s}$",
        "$5.0\\text{ ft/s}$",
        "$10.0\\text{ ft/s}$"
      ],
      "correctIndex": 0,
      "explanation": "A slow filling rate ensures that air is effectively pushed to high-point vents rather than being entrained as bubbles within the water column.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "If a pipeline system has an operating pressure of $100\\text{ psi}$, what is the minimum hydrostatic test pressure required by standard AWWA specifications?",
      "options": [
        "$150\\text{ psi}$",
        "$100\\text{ psi}$",
        "$125\\text{ psi}$",
        "$200\\text{ psi}$"
      ],
      "correctIndex": 0,
      "explanation": "Standard protocols require testing at $1.5 \\times$ the working pressure or a minimum floor of $150\\text{ psi}$.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "Why does High-Density Polyethylene (HDPE) pipe often show a pressure decline during the initial phase of a hydrostatic test even if there are no leaks?",
      "options": [
        "The material undergoes viscoelastic creep expansion",
        "The pipe joints are self-sealing",
        "Water is being absorbed into the plastic",
        "The air in the line is being compressed"
      ],
      "correctIndex": 0,
      "explanation": "As pressure is applied, the polymer chains align and the pipe diameter slightly increases, creating more volume and lowering the internal pressure.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "In the Modified Rebound Method for testing HDPE, what observation during Phase 3 indicates that the pipeline is leak-free?",
      "options": [
        "The pressure rises or remains static",
        "The pressure drops by at least $10\\%$",
        "The water temperature increases significantly",
        "The makeup water volume exceeds the air allowance"
      ],
      "correctIndex": 0,
      "explanation": "Because the pipe was previously stretched, lowering the pressure slightly allows the pipe to contract, which should compress the water and cause a 'rebound' in pressure.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "Where should the test pump and pressure gauge be connected to the pipeline to ensure the most accurate recording of the maximum test pressure?",
      "options": [
        "The lowest point in the test section",
        "The highest point in the test section",
        "Directly at the source water connection",
        "At every hydrant lead simultaneously"
      ],
      "correctIndex": 0,
      "explanation": "This location accounts for the additional head pressure provided by the weight of the water column in the rest of the pipe.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "According to ECWA specifications, what is the maximum allowable increment marking for a pressure gauge used during a hydrostatic test?",
      "options": [
        "$2\\text{ psi}$",
        "$5\\text{ psi}$",
        "$10\\text{ psi}$",
        "$1\\text{ bar}$"
      ],
      "correctIndex": 0,
      "explanation": "Fine increments are necessary to allow the Engineer to accurately distinguish small changes, such as the maximum allowable $5\\text{ psi}$ drop.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "What is the primary purpose of performing a 'leakage test' concurrently with the hydrostatic pressure test?",
      "options": [
        "To measure the volume of makeup water needed to maintain pressure",
        "To verify the chlorine concentration in the pipe",
        "To ensure all air has been dissolved into the water",
        "To check for external contamination of the trench"
      ],
      "correctIndex": 0,
      "explanation": "The amount of water required to return the system to the test pressure represents the total loss through joints, gaskets, or small defects.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "Prior to testing, which of the following must be done to ensure concrete thrust blocks do not fail under test pressure?",
      "options": [
        "Allow the concrete to cure for at least 5 to 7 days",
        "Keep the trench completely empty of water",
        "Install temporary foam pigs at every bend",
        "Apply a secondary layer of asphalt over the blocks"
      ],
      "correctIndex": 0,
      "explanation": "Concrete requires time to reach its design strength to resist the axial thrust forces generated when the pipe is pressurized.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "In the AWWA leakage formula $L = \\frac{SD\\sqrt{P}}{148,000}$, what does the variable $D$ represent?",
      "options": [
        "Nominal pipe diameter in inches",
        "Depth of the trench in feet",
        "Density of the water",
        "Duration of the test in hours"
      ],
      "correctIndex": 0,
      "explanation": "Leakage is proportional to the diameter of the pipe, as larger pipes have larger joint perimeters where leaks can occur.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "A contractor finds that a pressure test fails because trapped air is compressing in the line. Where is the most logical place to check for and release this air?",
      "options": [
        "Corporation cocks at the highest points of the section",
        "Drain ports at the lowest points of the section",
        "The test pump inlet valve",
        "The center of the thrust blocks"
      ],
      "correctIndex": 0,
      "explanation": "Air is lighter than water and naturally migrates to high-elevation points in the pipeline profile.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "What is the consequence if the calculated 'Air Volume Assessment' ($\\Delta V$) exceeds the maximum allowable limit ($\\Delta V_{max}$) during an HDPE test?",
      "options": [
        "The test must be aborted to vent additional air",
        "The pipeline is immediately certified as leaking",
        "The test pressure must be doubled to compensate",
        "The hold duration must be reduced to 30 minutes"
      ],
      "correctIndex": 0,
      "explanation": "Excessive air is highly compressible and will distort the results of the rebound test, potentially masking a real leak.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "Scenario: A 2,000-foot section of pipe is being tested. The starting pressure is $150\\text{ psi}$. After 2 hours, the pressure is $143\\text{ psi}$. What is the next step for a standard ECWA test?",
      "options": [
        "The test fails and the contractor must locate the leak",
        "The test passes because the drop is less than $10\\text{ psi}$",
        "Continue the test for another 2 hours without repairs",
        "Immediately connect the line to the active distribution system"
      ],
      "correctIndex": 0,
      "explanation": "A drop of $7\\text{ psi}$ exceeds the maximum allowable fluctuation of $5\\text{ psi}$ for a standard 2-hour test period.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "True or False: The pressure maintained at the test pump should be adjusted to account for the difference in elevation between the pump and the lowest point of the pipe section.",
      "options": [
        "True",
        "False"
      ],
      "correctIndex": 0,
      "explanation": "If the pump is at a different elevation than the lowest point (where the test pressure is specified), the pump gauge must be adjusted to ensure the pipe actually reaches the required pressure.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "A contractor is testing a $1,500$-foot section of $12$-inch ductile iron pipe. The pump is located at an elevation of $120$ feet, while the highest point in the test section is at $185$ feet. If the required test pressure at the high point is $150$ psi, what is the minimum pressure that must be maintained at the pump to satisfy this requirement?",
      "options": [
        "$178.1$ psi",
        "$150.0$ psi",
        "$215.0$ psi",
        "$121.9$ psi"
      ],
      "correctIndex": 0,
      "explanation": "The pressure at the pump must account for the head difference; $65$ feet of elevation head is approximately $28.1$ psi ($65 / 2.31$), which must be added to the $150$ psi target.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "During a hydrostatic test on a PVC pipeline, the pressure drops $4$ psi during the initial $2$-hour monitoring period. According to the ECWA specifications provided, what is the required next step for the contractor?",
      "options": [
        "Continue the test for an additional $2$ hours.",
        "Immediately fail the test and begin leak detection.",
        "Repressurize the line and restart the $2$-hour test.",
        "Record the test as a pass since it is under $5$ psi."
      ],
      "correctIndex": 0,
      "explanation": "Specifications state that if the drop is $3$ psi or greater but less than $5$ psi in $2$ hours, the test must be extended to a $4$-hour total duration.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "When performing the Modified Rebound Method on HDPE pipe, the Preliminary Phase I requires that if the residual pressure at $T=90$ minutes ($P_{90}$) is less than $70\\%$ of the Specified Test Pressure (STP), the test is considered a failure. What are the two primary causes for this specific failure mode?",
      "options": [
        "A physical leak or excessive trapped air dissolving into the water.",
        "Thermal expansion of the pipe wall or gauge inaccuracies.",
        "Viscoelastic creep or improper backfill compaction.",
        "Thrust block movement or joint over-insertion."
      ],
      "correctIndex": 0,
      "explanation": "A rapid decay in pressure during the expansion phase of HDPE testing indicates either the loss of volume through a leak or the compression/dissolution of air pockets.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "According to the PPI guidelines for HDPE pipelines, what is the maximum recommended axial filling velocity to avoid air entrainment and potential pressure surges?",
      "options": [
        "$10$ feet per minute",
        "$1.0$ foot per second",
        "$3.0$ feet per second",
        "$5$ feet per minute"
      ],
      "correctIndex": 0,
      "explanation": "Maintaining a velocity below $10$ ft/min prevents frothing and air being dissolved into the test water, especially on downward slopes.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "A water district utilizes the AWWA formula $L = \\frac{SD\\sqrt{P}}{148,000}$ for allowable leakage. If a contractor is testing a $1,000$-foot section of $8$-inch pipe at an average pressure of $150$ psi, what is the allowable makeup water for a $2$-hour test?",
      "options": [
        "$1.32$ gallons",
        "$0.66$ gallons",
        "$1.52$ gallons",
        "$2.64$ gallons"
      ],
      "correctIndex": 0,
      "explanation": "The calculation ($1,000 \\times 8 \\times \\sqrt{150} / 148,000$) results in $0.66$ gallons per hour, which must be multiplied by $2$ hours.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "If a hydrostatic test fails due to excessive pressure drop and the cause is found to be equipment failure rather than a leak, what is the 'rest and relaxation' requirement before the next test sequence for HDPE pipe?",
      "options": [
        "The test section must relax for $8$ hours.",
        "The test section must relax for $24$ hours.",
        "The pipe must be drained and refilled immediately.",
        "Testing can resume as soon as the equipment is repaired."
      ],
      "correctIndex": 0,
      "explanation": "Standard operating procedures for PE materials require an $8$-hour relaxation period to allow for elastic recovery after a failed or aborted test.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "In the context of the Air Volume Assessment (Phase II) of the Modified Rebound Method, what does it signify if the measured volume of water bled out ($\\Delta V$) is significantly greater than the calculated maximum allowable volume ($\\Delta V_{max}$)?",
      "options": [
        "There is an unacceptable volume of trapped air in the pipeline.",
        "The pipe material is stiffer than the modulus $E_R$ suggests.",
        "There is a high-pressure leak occurring simultaneously.",
        "The water temperature is lower than the thermal equilibrium point."
      ],
      "correctIndex": 0,
      "explanation": "Because air is highly compressible, a large volume of water must be removed to achieve a small pressure drop if significant air is present.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "When testing pipelines that include double-disc gate valves, why is it critical to reduce line pressure to the rated valve working pressure before opening them at the conclusion of a test?",
      "options": [
        "To prevent trapping excessive pressure between the gates.",
        "To avoid causing a vacuum inside the valve bonnet.",
        "To ensure the resilient seat does not detach from the gate.",
        "To prevent the valve from 'spinning' during operation."
      ],
      "correctIndex": 0,
      "explanation": "Testing above the rated working pressure can trap high pressure in the valve body, potentially damaging the internal components if not equalized properly.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "Under Illinois American Water specifications, if a system's normal operating pressure is $120$ psi, what is the required hydrostatic test pressure?",
      "options": [
        "$220$ psi",
        "$180$ psi",
        "$150$ psi",
        "$195$ psi"
      ],
      "correctIndex": 0,
      "explanation": "For systems $200$ psi or less, the requirement is $100$ psi above normal operating pressure, provided it does not exceed appurtenance ratings.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "A contractor is preparing to test a pipeline that includes cast concrete thrust blocks. According to the majority of provided sources, what is the minimum required curing time for the concrete before applying pressure?",
      "options": [
        "$5$ to $7$ days",
        "$24$ hours",
        "$14$ days",
        "$48$ hours"
      ],
      "correctIndex": 0,
      "explanation": "Different sources specify minimums of $5$ days (IAW/Iowa DOT) or $7$ days (PPI/GWCL) to ensure sufficient strength to resist test forces.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "If a test section contains $500$ feet of $6$-inch pipe and $500$ feet of $10$-inch pipe, how should the allowable leakage be determined for the total $1,000$-foot run?",
      "options": [
        "Calculate the allowable leakage for each diameter separately and sum the results.",
        "Use the formula based on the largest diameter for the entire length.",
        "Use the formula based on the average diameter ($8$ inches) for the entire length.",
        "The test section must be physically isolated into two separate tests by diameter."
      ],
      "correctIndex": 0,
      "explanation": "Standard AWWA procedures and local specifications require that sections with multiple diameters sum the individual calculated allowables.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "During Phase III (Main Test Phase) of the Modified Rebound Method for HDPE, what pressure trend indicates that the system is verified as leak-free?",
      "options": [
        "The pressure rises (rebounds) or remains static.",
        "The pressure continues to decline at a constant, linear rate.",
        "The pressure fluctuates rapidly within $\\pm 10\\%$ of the STP.",
        "The pressure drops to exactly zero and stabilizes."
      ],
      "correctIndex": 0,
      "explanation": "After the initial expansion and a subsequent small pressure drop, a leak-free HDPE pipe will show a slight pressure rise due to viscoelastic contraction.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "For a tapping sleeve and valve assembly, what is the typical pass/fail criteria when pressure testing the assembly prior to making the actual tap into the main?",
      "options": [
        "No pressure drop allowed in $15$ minutes at the required test pressure.",
        "Less than $5$ psi drop over $2$ hours.",
        "Leakage must be less than $0.1$ gallons per hour.",
        "Pressure must rise slightly due to the seal compression."
      ],
      "correctIndex": 0,
      "explanation": "Assembly testing for tapping components requires a short, high-stability test where any drop is unacceptable before proceeding with the tap.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    },
    {
      "prompt": "A field engineer notices that the pressure in a shallow, newly-installed pipeline is rising during the middle of the day despite no additional water being pumped in. What is the most likely 'field' cause for this phenomenon?",
      "options": [
        "Thermal expansion of the water due to rising ambient temperatures.",
        "The pipe material is undergoing 'negative creep'.",
        "Trapped air is finally dissolving into the water column.",
        "A check valve upstream has failed and is allowing backflow."
      ],
      "correctIndex": 0,
      "explanation": "Water in pipes, especially in shallow or exposed trenches, will expand as it heats up, causing a rise in internal pressure.",
      "subjectId": "water",
      "sectionId": "pressure",
      "sectionName": "Pressure Testing of Pipelines"
    }
  ],
  "water.disinfection": [
    {
      "prompt": "When using the continuous-feed method for disinfecting a new water main, what is the minimum required free chlorine residual that must remain after a 24-hour holding period?",
      "options": [
        "$10\\ mg/L$",
        "$25\\ mg/L$",
        "$50\\ mg/L$",
        "$0.5\\ mg/L$"
      ],
      "correctIndex": 0,
      "explanation": "For the continuous-feed method, an initial dose of at least $25\\ mg/L$ must result in a residual of no less than $10\\ mg/L$ after 24 hours.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "For large-diameter mains where continuous-feed is impractical, the slug method requires all interior surfaces to be exposed to a specific chlorine concentration for at least how many hours?",
      "options": [
        "3 hours",
        "12 hours",
        "24 hours",
        "16 hours"
      ],
      "correctIndex": 0,
      "explanation": "The slug method is designed for a shorter, high-concentration exposure period of at least 3 hours.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "During the slug method of disinfection, if the free chlorine residual in the slug is measured and found to have dropped below a certain threshold, the flow must be stopped and the slug re-chlorinated. What is this threshold?",
      "options": [
        "$50\\ mg/L$",
        "$10\\ mg/L$",
        "$100\\ mg/L$",
        "$25\\ mg/L$"
      ],
      "correctIndex": 0,
      "explanation": "According to both PPI and AWWA standards, the slug must maintain a residual of at least $50\\ mg/L$ as it moves through the main; if it drops below this, it must be boosted back to $100\\ mg/L$.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "What is the minimum recommended flushing velocity required to remove particulates and debris from a new main prior to the disinfection process?",
      "options": [
        "$3.0\\ ft/sec$",
        "$1.0\\ ft/sec$",
        "$5.0\\ ft/sec$",
        "$10.0\\ ft/sec$"
      ],
      "correctIndex": 0,
      "explanation": "A minimum velocity of $3.0\\ ft/sec$ is generally required to effectively scour the pipe and remove debris before chlorination.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "According to the guidelines for new water mains, how much time must pass between the collection of the first and second sets of bacteriological samples?",
      "options": [
        "16 hours",
        "1 hour",
        "4 hours",
        "48 hours"
      ],
      "correctIndex": 0,
      "explanation": "New main installation requires two sets of samples collected at least 16 hours apart to ensure no bacterial regrowth occurs.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "Under what condition can a repaired water main typically be returned to service before bacteriological testing is completed?",
      "options": [
        "If the main remained under positive pressure throughout the repair",
        "If the chlorine residual was $100\\ mg/L$ during flushing",
        "If the repair was completed in under 4 hours",
        "Only if the main is smaller than 6 inches in diameter"
      ],
      "correctIndex": 0,
      "explanation": "Maintaining positive pressure prevents contaminants from entering the pipe, allowing for a quicker return to service while testing is performed.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "When performing bacteriological testing, which specific organisms must be completely absent from a $100\\ ml$ water sample for it to be considered safe?",
      "options": [
        "Total coliform and E. coli",
        "Heterotrophic Plate Count (HPC) bacteria",
        "Legionella and Giardia",
        "Ammonia and Nitrates"
      ],
      "correctIndex": 0,
      "explanation": "Drinking water standards require the total absence of coliform bacteria and E. coli in any $100\\ ml$ sample.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "For large transmission mains, if surfaces are to be disinfected using a spray method, what is the required minimum concentration of the chlorine solution?",
      "options": [
        "$200\\ mg/L$",
        "$25\\ mg/L$",
        "$10\\ mg/L$",
        "$1000\\ mg/L$"
      ],
      "correctIndex": 0,
      "explanation": "Surfaces that cannot be filled must be sprayed with a high-concentration solution of at least $200\\ mg/L$ for 30 minutes.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "What is the intended outcome of final flushing after the 24-hour disinfection hold period is complete?",
      "options": [
        "Reducing chlorine residual to between $0.2\\ mg/L$ and $4.0\\ mg/L$",
        "Increasing the turbidity to clear the line of particulates",
        "Maintaining a residual of exactly $10\\ mg/L$",
        "Ensuring the water has a $pH$ level below 5.0"
      ],
      "correctIndex": 0,
      "explanation": "Final flushing must continue until the highly chlorinated water is replaced with potable water having a residual within the normal system range.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "When preparing a $1\\%$ chlorine solution using calcium hypochlorite for disinfection, approximately how much chemical is required per gallon of water?",
      "options": [
        "$1\\ pound$ in $8\\ gallons$",
        "$1\\ pound$ in $100\\ gallons$",
        "$8\\ pounds$ in $1\\ gallon$",
        "$1\\ pound$ in $1\\ gallon$"
      ],
      "correctIndex": 0,
      "explanation": "The standard ratio for a $1\\%$ solution is $1\\ lb$ of calcium hypochlorite to $8\\ gallons$ of water.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "If initial disinfection and flushing fail to produce satisfactory bacteriological samples, and subsequent check samples also show coliform presence, what is the required next step?",
      "options": [
        "Re-chlorinate the main using the continuous-feed method",
        "Replace the entire section of new pipe",
        "Apply a slug of $500\\ mg/L$ chlorine immediately",
        "Continue flushing at $10\\ ft/sec$ for 48 hours"
      ],
      "correctIndex": 0,
      "explanation": "Persistent failure requires repeating the disinfection process, specifically using the continuous-feed method until results are acceptable.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "When disinfecting a repaired main that was depressurized or dewatered, where should the bacteriological samples be collected?",
      "options": [
        "Downstream of the repair and at intervals of $200\\ ft$ within the isolated section",
        "Only at the exact location of the pipe repair",
        "Only at the closest fire hydrant to the main valve",
        "At the treatment plant to check system-wide impacts"
      ],
      "correctIndex": 0,
      "explanation": "Samples must be taken downstream and throughout the affected segment to ensure the entire disturbed area is free of bacteria.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "Engineer Sally is disinfecting $100\\ ft$ of $12\\text{-inch}$ pipe to achieve a concentration of $25\\ mg/L$. Based on standard tables, how many pounds of $100\\%$ chlorine are required?",
      "options": [
        "$0.120\\ lb$",
        "$0.054\\ lb$",
        "$0.217\\ lb$",
        "$1.44\\ lb$"
      ],
      "correctIndex": 0,
      "explanation": "According to the AWWA standard tables provided in the sources, a $12\\text{-inch}$ pipe requires $0.120\\ lb$ of chlorine per $100\\ ft$.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "What is the primary reason why it is difficult to maintain a chlorine residual in dead ends and zones with high water age?",
      "options": [
        "Chlorine demand eventually consumes the available residual over time",
        "High pressure in dead ends forces chlorine out of the water",
        "Bacteria in dead ends are naturally resistant to chlorine",
        "The $pH$ of the water increases significantly in stagnant areas"
      ],
      "correctIndex": 0,
      "explanation": "As water sits, it reacts with pipe surfaces and organics, consuming the 'residual' until it drops below the required $0.2\\ mg/L$ minimum.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "Which factor makes liquid chlorine (gas) a more challenging choice for disinfection compared to calcium hypochlorite?",
      "options": [
        "It requires special injection equipment and experienced operators",
        "It is significantly more expensive than other forms",
        "It only contains $50\\%$ available chlorine",
        "It cannot be used for the continuous-feed method"
      ],
      "correctIndex": 0,
      "explanation": "Chlorine gas involves high-pressure cylinders and safety risks that require specialized training and regulators.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "In the event of a pipe repair where the system is not depressurized, what is the requirement for bacteriological testing?",
      "options": [
        "Testing is generally not required",
        "One set of samples must be taken 16 hours apart",
        "The main must be super-chlorinated for 3 hours",
        "Samples must be taken at the treatment plant"
      ],
      "correctIndex": 0,
      "explanation": "If the main is kept under positive pressure at all times, the risk of contamination is minimal and testing is usually not mandated.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "True or False: When disinfecting with the tablet method, the main should be filled at a high velocity to ensure the tablets dissolve as quickly as possible.",
      "options": [
        "False",
        "True"
      ],
      "correctIndex": 0,
      "explanation": "The main should be filled at a low velocity ($< 1\\ ft/sec$) to ensure the tablets dissolve slowly and the chlorine is distributed evenly.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "The difference between the chlorine dose applied to a system and the chlorine residual measured after a period of time is known as:",
      "options": [
        "Chlorine Demand",
        "Free Chlorine",
        "Combined Chlorine",
        "Contact Time"
      ],
      "correctIndex": 0,
      "explanation": "Demand is defined as the amount of chlorine used up by reactions with organic matter, minerals, and bacteria.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "What chemical is typically present in sterile sample bottles used for bacteriological analysis to neutralize any remaining chlorine?",
      "options": [
        "Sodium thiosulfate",
        "Calcium hypochlorite",
        "Potable water",
        "Nitric acid"
      ],
      "correctIndex": 0,
      "explanation": "Sodium thiosulfate is added to sample bottles to 'quench' the chlorine so it doesn't continue killing bacteria after the sample is taken.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "According to the Apple Valley Heights County Water District, how many volumes of water turnover are recommended for flushing a repaired main before returning it to service?",
      "options": [
        "Three volumes",
        "One volume",
        "Ten volumes",
        "Half a volume"
      ],
      "correctIndex": 0,
      "explanation": "Flushing to achieve three volumes of turnover ensures that any stagnant or potentially contaminated water is fully replaced.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "A contractor is disinfecting a new water main using the tablet method. If the water temperature is measured at $40^\\circ F$ ($4.4^\\circ C$), what is the minimum required hold time before checking for a chlorine residual?",
      "options": [
        "24 hours",
        "48 hours",
        "72 hours",
        "3 hours"
      ],
      "correctIndex": 1,
      "explanation": "Guidelines specify that the hold time must be doubled to 48 hours when the water temperature falls below $41^\\circ F$ ($5^\\circ C$).",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "During the disinfection of a long-diameter main using the slug method, the free chlorine residual is measured at $45\\ mg/L$ at a midpoint sampling station. Based on AWWA and PPI standards, what is the required immediate action?",
      "options": [
        "Continue the flow but increase the contact time to 6 hours.",
        "Stop the flow and relocate chlorination equipment to the head of the slug to restore $100\\ mg/L$.",
        "Proceed with the test as long as the final residual at the end of the line is above $10\\ mg/L$.",
        "Record the drop and perform a double-volume flush after the 3-hour period."
      ],
      "correctIndex": 1,
      "explanation": "If the residual in the slug drops below $50\\ mg/L$ at any point, the flow must be stopped and the concentration restored to at least $100\\ mg/L$.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "A utility crew is performing final flushing on a newly disinfected main. To ensure the effective removal of biofilm, what is the preferred flushing velocity?",
      "options": [
        "$2.0\\ ft/sec$",
        "$3.0\\ ft/sec$",
        "$5.0\\ ft/sec$",
        "$10.0\\ ft/sec$"
      ],
      "correctIndex": 2,
      "explanation": "While $3.0\\ ft/sec$ is acceptable for scouring, $5.0\\ ft/sec$ is specifically preferred for the more difficult task of removing biofilm.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "When taking bacteriological samples for a newly installed water main, what is the standard protocol regarding the timing and number of sample sets required before the line is placed into service?",
      "options": [
        "One set of samples collected immediately after the 24-hour hold period.",
        "Two sets of samples collected at least 16 hours apart (or 15 minutes apart after a 16-hour rest).",
        "Three sets of samples taken 1 hour apart after the line has been flushed for three volumes.",
        "One set of samples taken every 200 feet regardless of the time between samples."
      ],
      "correctIndex": 1,
      "explanation": "Regulations for new mains require two consecutive sets of clean samples to ensure the disinfection was successful and no regrowth occurs.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "After the 24-hour retention period for a main disinfected via the continuous-feed method, the free chlorine residual is measured at $8\\ mg/L$. What is the correct protocol according to UCR and AWWA standards?",
      "options": [
        "The residual is sufficient because it is above the $0.2\\ mg/L$ threshold for drinking water.",
        "Flush the system until the residual matches the campus supply, then sample.",
        "Repeat the chlorination process from the beginning.",
        "Proceed to bacteriological testing immediately to see if the $8\\ mg/L$ was effective."
      ],
      "correctIndex": 2,
      "explanation": "Standards require a residual of at least $10\\ mg/L$ after 24 hours; if the residual is lower, the disinfection must be repeated.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "Bacteriological test results for a new main show an absence of total coliform and E. coli, but the Heterotrophic Plate Count (HPC) is reported at $650\\ CFU/mL$. How should the operator proceed?",
      "options": [
        "The line is ready for service because coliforms are absent.",
        "Wait 24 hours and re-test without further flushing.",
        "Resume flushing and collect another set of HPC and coliform samples until HPC is below $500\\ CFU/mL$.",
        "Perform a secondary high-dose chlorination immediately."
      ],
      "correctIndex": 2,
      "explanation": "If HPC exceeds $500\\ CFU/mL$, flushing must continue and new samples must be taken until both coliform absence and lower HPC are achieved.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "A 2,500-foot segment of a new water main is being sampled. According to SunCam and American Water Military Services guidelines, what is the minimum number of sampling locations required for this segment (excluding branches)?",
      "options": [
        "2 locations",
        "3 locations",
        "4 locations",
        "13 locations"
      ],
      "correctIndex": 2,
      "explanation": "Guidelines require samples at the beginning, at the end, and at intervals not exceeding 1,200 feet ($2,500/1,200$ requires two intermediate points or one intermediate point and the start/end).",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "An uncontrolled pipe break occurs where muddy trench water is observed entering the pipe. If the pipe is large enough for entry, which disinfection method is specifically allowed for this contamination scenario?",
      "options": [
        "Tablet method",
        "Spray method",
        "Slug method with $50\\ mg/L$ residual",
        "Unidirectional flushing with potable water only"
      ],
      "correctIndex": 1,
      "explanation": "For uncontrolled and contaminated breaks in large pipes, spraying all wetted surfaces with a $200\\ mg/L$ chlorine solution is an approved option.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "A maintenance team is returning a repaired water main to service. The main was kept under positive pressure at all times during the repair. According to UCR guidelines, what are the bacteriological testing requirements?",
      "options": [
        "One set of samples must be collected before the line returns to service.",
        "Two sets of samples taken 16 hours apart are required.",
        "Bacteriological testing is not required.",
        "One set of samples is required, but the line can be returned to service before results are in."
      ],
      "correctIndex": 2,
      "explanation": "For repairs where the main is successfully kept under positive pressure at all times, the documentation states that testing is not required.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    },
    {
      "prompt": "A utility is discharging heavily chlorinated water into a sensitive environmental area. Which chemical agent is commonly used to neutralize the chlorine, and what is a critical monitoring step?",
      "options": [
        "Calcium hypochlorite; monitor for a residual of $10\\ mg/L$.",
        "Sodium thiosulfate; monitor to ensure residual is reduced to matching the baseline or non-detectable levels.",
        "Ammonium sulfate; monitor for chloramine formation.",
        "Ascorbic acid; monitor for an increase in pH to 9.0."
      ],
      "correctIndex": 1,
      "explanation": "Sodium thiosulfate is a neutralizing agent, and dosing must be monitored to ensure the water matches the receiving system or has no detectable chlorine.",
      "subjectId": "water",
      "sectionId": "disinfection",
      "sectionName": "Disinfection & Recommissioning"
    }
  ],
  "water.flushing": [
    {
      "prompt": "When performing a preliminary flush of a new water main, what is the minimum required fluid velocity to effectively remove debris?",
      "options": [
        "$1.0\\ \\text{fps}$ ($0.30\\ \\text{m/s}$)",
        "$3.0\\ \\text{fps}$ ($0.91\\ \\text{m/s}$)",
        "$5.0\\ \\text{fps}$ ($1.52\\ \\text{m/s}$)",
        "$10.0\\ \\text{fps}$ ($3.05\\ \\text{m/s}$)"
      ],
      "correctIndex": 1,
      "explanation": "A minimum velocity of $3.0\\ \\text{fps}$ is industry standard for suspending and removing sand, silt, and loose mineral deposits.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "What is the primary operational advantage of Unidirectional Flushing (UDF) compared to conventional flushing?",
      "options": [
        "It requires significantly less planning and equipment isolation.",
        "It achieves higher scouring velocities while using up to $40\\%$ less water.",
        "It allows water to flow from multiple directions to maximize turbulence.",
        "It eliminates the need to notify customers of potential water discoloration."
      ],
      "correctIndex": 1,
      "explanation": "By isolating specific runs, UDF focuses the system's hydraulic energy to clean pipes more efficiently with less total volume.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "During a flushing operation, what is the minimum pressure that must be maintained in the adjacent distribution zones?",
      "options": [
        "$10\\ \\text{psi}$",
        "$20\\ \\text{psi}$",
        "$40\\ \\text{psi}$",
        "$60\\ \\text{psi}$"
      ],
      "correctIndex": 1,
      "explanation": "Maintaining $20\\ \\text{psi}$ is critical to preventing groundwater intrusion through pipe joints and avoiding backflow conditions.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "In cold climates, how can an inspector verify that a fire hydrant is draining properly to avoid freezing damage?",
      "options": [
        "By checking for a small amount of suction over the exposed nozzle.",
        "By visually inspecting the main valve for debris like wood or soda cans.",
        "By measuring the turbidity of the water after the initial flush.",
        "By ensuring the nozzle section is separated from the traffic section."
      ],
      "correctIndex": 0,
      "explanation": "Feeling suction indicates that the water column is dropping and the drain holes are clear and functional.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "To effectively strip cohesive biological films from pipe walls, which flushing velocity is preferred?",
      "options": [
        "Exactly $3.0\\ \\text{fps}$",
        "At least $5.0\\ \\text{fps}$",
        "$0.8\\ \\text{m/s}$",
        "Above $12.0\\ \\text{fps}$"
      ],
      "correctIndex": 1,
      "explanation": "A higher velocity of $5.0\\ \\text{fps}$ is necessary to provide the shear force required to remove the plaque-like coating of a biofilm.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "According to the provided guidelines, what is the recommended order of operations for a Unidirectional Flushing sequence?",
      "options": [
        "Starting from the extremities and working back toward the water source.",
        "Starting from the water source and working outward toward extremities.",
        "Isolating the entire system at once and flushing from a central hydrant.",
        "Focusing only on dead ends first before addressing the main distribution loops."
      ],
      "correctIndex": 1,
      "explanation": "Flushing from the source ensures that clean water is always used to scour the next segment, preventing re-contamination.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "What is a recommended action for field crews regarding the operation of valves and hydrants to prevent water hammer?",
      "options": [
        "Open the hydrant as quickly as possible to maximize initial scouring.",
        "Open washout valves or hydrants slowly.",
        "Only open the hydrant halfway to maintain system pressure.",
        "Close the isolating valve before opening the flush hydrant."
      ],
      "correctIndex": 1,
      "explanation": "Slow operation allows the water velocity to increase gradually, mitigating the risk of destructive pressure waves.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "When flushing a new waterline, how much water should typically pass through the pipe before stopping?",
      "options": [
        "One full pipe volume.",
        "Three pipe volumes.",
        "$1,000$ gallons regardless of pipe size.",
        "Until the water has been stagnant for at least $24$ hours."
      ],
      "correctIndex": 1,
      "explanation": "Flushing three pipe volumes ensures thorough turnover and a higher probability that all particulates have been removed.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "A utility is flushing a $12$-inch diameter pipe. According to the AWWA C651 standards provided, how many $2\\ 1/2$-inch fire hydrant outlets are needed to reach the required flow rate?",
      "options": [
        "$1$ outlet",
        "$2$ outlets",
        "$3$ outlets",
        "$5$ outlets"
      ],
      "correctIndex": 1,
      "explanation": "Two outlets are necessary to safely exceed the $1,060\\ \\text{gpm}$ flow rate required for a $12$-inch main.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "In scenarios where maintaining chlorine residuals is difficult, such as dead ends, what is the recommended maintenance device?",
      "options": [
        "A soft foam swab (pig).",
        "An automatic flushing valve.",
        "A backflow preventer.",
        "A detector check valve assembly."
      ],
      "correctIndex": 1,
      "explanation": "These battery-operated valves can be programmed to discharge water periodically to keep the water fresh and the residual stable.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "Why is it important to remove foreign material like tire innertubes or chunks of wood from a hydrant lead line during flushing?",
      "options": [
        "These items can block the main valve, hindering the ability to open or close the hydrant.",
        "These items increase the chlorine demand of the water system by $50\\%$.",
        "These items are required to be kept as evidence for vandalism reports.",
        "They prevent the 'Hunter's Curve' from accurately estimating demand."
      ],
      "correctIndex": 0,
      "explanation": "Debris can become lodged in the seat of the valve, preventing a watertight seal or mechanical operation.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "What is the recommended advice for customers located on a street where water main flushing is actively occurring?",
      "options": [
        "Run hot water immediately to flush out building pipes.",
        "Do not use water or flush toilets during the flushing hours.",
        "Open all faucets to help the utility achieve higher velocities.",
        "Increase their use of water-using appliances to clear the service lateral."
      ],
      "correctIndex": 1,
      "explanation": "Using water during flushing can draw disturbed sediments and debris into the building's internal plumbing and filters.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "A utility is preparing to flush a new $12\\text{-inch}$ water main to achieve a scouring velocity of $3.0\\text{ ft/s}$. If the system maintains a residual pressure of $40\\text{ psi}$ and uses standard $2\\,1/2\\text{-inch}$ fire hydrant outlets, what is the minimum number of hydrant outlets that must be opened to meet this requirement?",
      "options": [
        "1 outlet",
        "2 outlets",
        "3 outlets",
        "5 outlets"
      ],
      "correctIndex": 1,
      "explanation": "For a $12\\text{-inch}$ pipe, a flow of $1,060\\text{ gpm}$ is required; since one $2\\,1/2\\text{-inch}$ outlet discharges approximately $1,000\\text{ gpm}$ at $40\\text{ psi}$, two outlets are necessary.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "During a Unidirectional Flushing (UDF) program, an operator notes that the system pressure in an adjacent zone has dropped to $18\\text{ psi}$. According to best practices, what is the immediate risk associated with this pressure level?",
      "options": [
        "Pipe burst due to water hammer",
        "Cavitation within the fire hydrant barrel",
        "Groundwater intrusion or backflow",
        "Permanent scouring of the pipe lining"
      ],
      "correctIndex": 2,
      "explanation": "Pressures below $20\\text{ psi}$ can allow contaminated groundwater to enter through pipe joints or trigger backflow from private plumbing systems.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "In a scenario where a water utility must remove a cohesive biological film (biofilm) from the interior walls of an aging $8\\text{-inch}$ cast iron pipe, what is the preferred minimum flushing velocity?",
      "options": [
        "$1.0\\text{ ft/s}$",
        "$2.0\\text{ ft/s}$",
        "$3.0\\text{ ft/s}$",
        "$5.0\\text{ ft/s}$"
      ],
      "correctIndex": 3,
      "explanation": "A velocity of $5.0\\text{ ft/s}$ is specifically cited as the preferred scouring velocity for the removal of cohesive biofilms and biomat.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "An engineer is siting washouts for a new transmission main through a hilly region. According to standard operating procedures, where is the most effective location for these washouts?",
      "options": [
        "At the highest elevation points to release air pockets",
        "At the midpoint of every $1,500\\text{ ft}$ segment regardless of topography",
        "At low points where they can drain water from both directions",
        "Directly upstream of every check valve and backflow device"
      ],
      "correctIndex": 2,
      "explanation": "Washouts must be placed at low points to facilitate the removal of heavy sediments and allow gravity-assisted draining of the adjacent pipe sections.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "A contractor is performing preliminary flushing on a $24\\text{-inch}$ diameter main. Due to site constraints, they cannot achieve a velocity of $3.0\\text{ ft/s}$. Which alternative method is acceptable according to American Water standards for this specific pipe size?",
      "options": [
        "Increasing the chlorine dose to $300\\text{ mg/L}$ to compensate for lack of flow",
        "Broom-sweeping the interior of the pipe",
        "Recirculating water using a portable pump at $1.0\\text{ ft/s}$ for $24\\text{ hours}$",
        "Flushing with compressed air (slug-flow) to increase turbulence"
      ],
      "correctIndex": 1,
      "explanation": "For pipes $24\\text{ inches}$ or larger, manually sweeping and removing sweepings is an acceptable alternative to high-velocity flushing.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "When performing Unidirectional Flushing, why is it critical to start the sequence at the water source or storage tank and work outward toward the system extremities?",
      "options": [
        "To ensure that the highest available pressure is used for the first segment",
        "To prevent drawing sediment and dirty water into clean sections",
        "To minimize the use of dechlorination chemicals at the source",
        "To allow the fire department to log pressures at the furthest point first"
      ],
      "correctIndex": 1,
      "explanation": "Flushing from the source outward ensures that only clean water is used to scour downstream pipes, pushing contaminants toward discharge points.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "A technician is maintaining a dry-barrel fire hydrant in a cold climate. After closing the main valve and removing a nozzle cap, they observe that there is no suction at the open nozzle. What does this likely indicate?",
      "options": [
        "The breakaway flange is improperly set too high",
        "A clogged drain hole which could lead to barrel freezing",
        "The operating nut is stripped and not fully closing the valve",
        "The thrust block has shifted, misaligning the duck-foot bend"
      ],
      "correctIndex": 1,
      "explanation": "In dry-barrel hydrants, a lack of suction at the nozzle after closing the valve indicates the weep holes are blocked, preventing the water from draining.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "During the final flushing of a newly disinfected main, at what point can the flushing operation be terminated?",
      "options": [
        "Once two full pipe volumes have been discharged",
        "When the water reaches a turbidity level below $5.0\\text{ NTU}$",
        "When the chlorine residual matches the level of the existing distribution system",
        "After $15\\text{ minutes}$ of continuous flow at $3.0\\text{ ft/s}$"
      ],
      "correctIndex": 2,
      "explanation": "Final flushing must continue until the highly chlorinated water is replaced by potable water with a residual typical of the rest of the system.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "If a utility is flushing a $10\\text{-inch}$ water main and intends to use $1\\,1/2\\text{-inch}$ taps because fire hydrants are unavailable, how many taps are required to achieve a $3.0\\text{ ft/s}$ velocity, assuming a $40\\text{ psi}$ residual pressure?",
      "options": [
        "1 tap",
        "2 taps",
        "3 taps",
        "5 taps"
      ],
      "correctIndex": 2,
      "explanation": "According to the AWWA and Iowa DOT specifications, a $10\\text{-inch}$ main requires three $1\\,1/2\\text{-inch}$ taps to reach the minimum flushing velocity.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    },
    {
      "prompt": "What is the primary risk of exceeding a flushing velocity of $10\\text{ ft/s}$ in a water distribution system?",
      "options": [
        "Inability to accurately measure chlorine residuals",
        "Excessive consumption of neutralizing agents during dechlorination",
        "Water hammer and potential damage to piping and thrust restraints",
        "Reduction of the contact time for disinfectant solutions below the $24\\text{-hour}$ limit"
      ],
      "correctIndex": 2,
      "explanation": "Velocities above $10\\text{ ft/s}$ are dangerously high and can lead to hydraulic shocks or structural failure of bends and joints.",
      "subjectId": "water",
      "sectionId": "flushing",
      "sectionName": "Flushing of Pipelines"
    }
  ],
  "water.valves": [
    {
      "prompt": "According to GWCL operating procedures, what is the required number of valves to be installed at a pipe junction with $n$ branches?",
      "options": [
        "$n - 1$",
        "$n + 1$",
        "$n$",
        "$n / 2$"
      ],
      "correctIndex": 0,
      "explanation": "Installing $n-1$ valves ensures that any single branch can be isolated while maintaining flow to the others.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "When selecting a valve for a pipeline with a diameter of $500\\text{ mm}$, which type is recommended for effective flow modulation and throttling?",
      "options": [
        "Butterfly valve",
        "Gate valve",
        "Air valve",
        "Non-return valve"
      ],
      "correctIndex": 0,
      "explanation": "For larger diameters, typically above $300\\text{ mm}$, butterfly valves are preferred for their ability to throttle flow efficiently.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "For 'critical' valves that remain closed most of the time, such as District Metered Area (DMA) isolation valves, which seal type is required?",
      "options": [
        "Metal-to-metal seals",
        "Resilient seals",
        "Caulked lead seals",
        "Braided hemp seals"
      ],
      "correctIndex": 0,
      "explanation": "Metal-to-metal seals are specified for valves that are rarely operated to ensure long-term durability and a tight shut-off.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "In a water distribution network, where should washouts be specifically sited to ensure effective maintenance?",
      "options": [
        "At low points of the pipeline profile",
        "At the highest elevation points",
        "Every $500\\text{ meters}$ regardless of topography",
        "Directly upstream of every fire hydrant"
      ],
      "correctIndex": 0,
      "explanation": "Placing washouts at low points allows gravity to assist in draining sediment and clearing the line of 'dirty' water.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "What is the 'rule of thumb' for identifying a pronounced high point that requires an air valve installation?",
      "options": [
        "It is $3\\text{ m}$ higher than the preceding or succeeding low points",
        "It is $10\\text{ m}$ higher than the surrounding terrain",
        "The pipe diameter is less than $100\\text{ mm}$",
        "The pipe section exceeds $1\\text{ km}$ in length"
      ],
      "correctIndex": 0,
      "explanation": "A $3\\text{ m}$ vertical difference is the standard threshold for requiring an air valve to manage trapped air pockets.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "During the maintenance of a seized valve, what technique should the operator use to break up internal rust without damaging the stem?",
      "options": [
        "A back-and-forth 'rocking' motion",
        "Applying maximum torque using a power-actuator",
        "Continuous clockwise rotation until movement occurs",
        "Heating the valve box with a torch"
      ],
      "correctIndex": 0,
      "explanation": "Rocking the valve helps clear tuberculation and rust incrementally without applying the excessive torque that snaps stems.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "A standard $6\\text{-inch}$ gate valve typically requires how many turns to reach a fully closed position?",
      "options": [
        "$18$ to $24$ turns",
        "$5$ to $10$ turns",
        "$40$ to $50$ turns",
        "$1$ to $2$ turns"
      ],
      "correctIndex": 0,
      "explanation": "This range is the expected standard; fewer turns often suggest that sediment is trapped in the valve gate.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "When exercising a valve, why is it recommended to open it a few turns after reaching the fully closed position before final closure?",
      "options": [
        "To allow high-velocity water to flush sediment from the valve seat",
        "To prevent the 'water hammer' effect in the adjacent zone",
        "To verify the direction of opening",
        "To relieve thermal expansion pressure on the stem"
      ],
      "correctIndex": 0,
      "explanation": "Temporarily creating a small gap increases water velocity, which scours away sediment that might prevent a tight seal.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "What is the primary risk of allowing system pressure to drop below $20\\text{ psi}$ ($138\\text{ kPa}$) during a flushing or repair incident?",
      "options": [
        "Backflow and groundwater intrusion through pipe joints",
        "Immediate bursting of the pipe due to vacuum forces",
        "Permanent damage to the Pressure Reducing Valve (PRV) pilots",
        "Sudden increase in tuberculation rates"
      ],
      "correctIndex": 0,
      "explanation": "Low pressure can create a vacuum-like effect that pulls external contaminants or groundwater into the potable water system.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "Which device is used to measure the volumetric flow at theDMA inlet to help utilities manage night-time pressure hotspots?",
      "options": [
        "Electromagnetic or Mechanical Water Meters",
        "Air Relief Valves",
        "Sluice Gates",
        "Automatic Flushing Valves"
      ],
      "correctIndex": 0,
      "explanation": "These meters, often combined with data loggers, provide the necessary flow data to identify and manage leakage.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "In the context of High-Density Polyethylene (HDPE) pipelines, what is the key difference between electrofusion and compression fittings?",
      "options": [
        "Electrofusion melts the pipe surfaces to join them, while compression uses mechanical force",
        "Electrofusion is for low-pressure only, while compression is for high-pressure",
        "Compression fittings require a 9V battery, while electrofusion uses a generator",
        "Compression fittings are permanent, while electrofusion joints are reusable"
      ],
      "correctIndex": 0,
      "explanation": "Electrofusion uses electrical current for a thermal bond; compression fittings rely on tightening a nut to squeeze a seal against the pipe.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "When filling a new water main prior to testing, what is the maximum recommended filling velocity to prevent air entrapment and surge pressures?",
      "options": [
        "$1\\text{ foot/sec}$",
        "$3\\text{ feet/sec}$",
        "$10\\text{ feet/sec}$",
        "$0.25 \\times DN$ velocity"
      ],
      "correctIndex": 0,
      "explanation": "A slow velocity allows air to be effectively vented through hydrants or air valves as the water rises.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "What is the specific purpose of the 2-inch automatic flushing valves recommended for dead-ends and low-usage areas?",
      "options": [
        "To improve disinfection residuals by discharging stale water",
        "To act as a primary air relief point for the network",
        "To measure the flow rate for billing purposes",
        "To provide emergency fire suppression flow"
      ],
      "correctIndex": 0,
      "explanation": "Automated flushing at low-demand times (like 3:00 AM) ensures fresh water with adequate chlorine enters the dead-end.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "What phenomenon is characterized by the formation and collapse of vapor bubbles that can cause erosion and pitting on valve components?",
      "options": [
        "Cavitation",
        "Tuberculation",
        "Water Hammer",
        "Nitrification"
      ],
      "correctIndex": 0,
      "explanation": "Cavitation occurs due to rapid pressure and velocity changes, leading to physical damage and reduced control accuracy.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "According to the GWA SOP, which maintenance tool is used to determine if water is still leaking through a valve gate after it has been closed?",
      "options": [
        "A listening stick",
        "A VITALS handheld controller",
        "A pressure gauge at the hydrant",
        "A 9V battery tester"
      ],
      "correctIndex": 0,
      "explanation": "Listening sticks (acoustic devices) allow operators to hear the sound of water movement or vibration indicating an incomplete seal.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "A utility is designing a new District Metered Area (DMA) and needs to select isolation valves that will remain closed for several years at a time. According to standard operating procedures for critical isolation, which valve seat configuration should be prioritized for these specific locations?",
      "options": [
        "Resilient seal valves to ensure bubble-tight shut-off during rare operations.",
        "Metal-to-metal seals to prevent degradation during long periods of inactivity.",
        "Butterfly valves with EPDM seats to allow for better flow modulation if the DMA boundaries change.",
        "Resilient seat gate valves with gearboxes to regulate closing speed and prevent water hammer."
      ],
      "correctIndex": 1,
      "explanation": "Standard procedures dictate that critical valves closed for long durations, such as DMA isolation or scour valves, should utilize metal-to-metal seals to maintain integrity.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "While exercising an $8\\text{-inch}$ gate valve in the distribution network, a maintenance technician records a total of $14$ full turns before the operating nut stops moving. Based on the standard formula for gate valve operation, what is the most likely field assessment?",
      "options": [
        "The valve is fully closed and operational as the number of turns meets the minimum threshold.",
        "The valve stem is likely broken because the nut should have continued to rotate indefinitely.",
        "Sediment is likely trapped in the valve gate, preventing a complete shut-off.",
        "The valve is a butterfly valve, which typically requires fewer turns than a standard gate valve."
      ],
      "correctIndex": 2,
      "explanation": "Using the formula $(3 \\times D) + 2$, an $8\\text{-inch}$ valve requires approximately $26$ turns; reaching only $14$ turns suggests an obstruction in the seat.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "An engineer needs to size a new air valve for a section of $600\\text{mm}$ nominal diameter ($DN$) water main. Following the recommended rule of thumb for air valve sizing, what is the appropriate nominal diameter for the air valve?",
      "options": [
        "$50\\text{mm}$",
        "$100\\text{mm}$",
        "$150\\text{mm}$",
        "$300\\text{mm}$"
      ],
      "correctIndex": 2,
      "explanation": "The sizing guide uses the formula $0.25 \\times DN$, and $0.25 \\times 600\\text{mm} = 150\\text{mm}$.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "When performing a repair on a $250\\text{mm}$ HDPE pipeline using mechanical couplings, which additional measure is mandatory to prevent joint pull-out over time?",
      "options": [
        "Installing external concrete thrust blocks directly behind the coupling.",
        "Applying a high-torque pneumatic wrench to over-compress the mechanical gasket.",
        "Electro-fusing structural flex restraints and backing flanges to the pipe ends.",
        "Wrapping the joint in a polyethylene encasement to prevent soil-induced friction."
      ],
      "correctIndex": 2,
      "explanation": "Mechanical joints on HDPE lose compression over time due to creep; therefore, they must be structurally restrained to prevent pull-out.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "In a scenario where a distribution network experiences high static pressure exceeding $65\\text{m}$ of head during night-time hours, a Pressure Reducing Valve (PRV) is installed at the DMA boundary. What is the primary mechanism by which this installation reduces Non-Revenue Water (NRW)?",
      "options": [
        "It increases the accuracy of ultrasonic meters by stabilizing the flow velocity.",
        "It reduces the Minimum Night Flow (MNF) by lowering the rate of discharge from existing leaks.",
        "It eliminates apparent losses by preventing unauthorized consumption during low-demand periods.",
        "It prevents air entrainment in the lines, which otherwise causes meters to over-read."
      ],
      "correctIndex": 1,
      "explanation": "Leakage rates are directly related to pressure; reducing static pressure at night significantly lowers the volume of water lost through leaks.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "A field team is installing a new fire hydrant at the dead end of a $160\\text{mm}$ uPVC pipeline. According to the standard installation procedure for dead ends, which component is used to transition the flow vertically to the hydrant?",
      "options": [
        "A center flanged tee with a resilient seat branch valve.",
        "A duck foot bend coupled to a flange at the dead end.",
        "A mechanical joint cross with three plugged ends.",
        "A high-density polyethylene (HDPE) spool with an electrofusion saddle."
      ],
      "correctIndex": 1,
      "explanation": "For dead ends, a duck foot bend is used, with the side perpendicular to the pipeline having a $75\\text{mm}$ flange to hold the hydrant.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "During the maintenance of a seized distribution valve, the technician is instructed to use a 'rocking' motion. What is the technical purpose of this specific procedure?",
      "options": [
        "To align the operating nut with the GPS coordinates in the GIS system.",
        "To flush sediment away from the bonnet bolts using high-pressure water.",
        "To break up internal rust and debris without snapping the valve stem.",
        "To ensure the valve is operating in a clockwise direction for opening."
      ],
      "correctIndex": 2,
      "explanation": "A back-and-forth rocking motion allows for the gradual clearance of internal corrosion while minimizing excessive torque that could break the stem.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "Air valves are required to be installed near isolation and check valves in a distribution network. What is the primary operational risk being mitigated by this specific placement?",
      "options": [
        "Excessive pressure thrusts during fire flow events.",
        "Negative pressures that may occur when the pipeline is being drained.",
        "High-velocity scouring that could damage valve seats.",
        "Thermal expansion of the water during stagnant low-demand periods."
      ],
      "correctIndex": 1,
      "explanation": "Isolation and check valves can create vacuums when lines are drained; air valves allow air in to prevent pipe collapse or contamination from backsiphonage.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "A utility is installing a $350\\text{mm}$ line and requires a valve that can be used for effective flow modulation and throttling. Which type of valve is recommended for this diameter and function?",
      "options": [
        "A standard gate valve because it provides a clear, unobstructed flow path.",
        "A butterfly valve, as it is preferred for larger pipes to ensure flow modulation.",
        "A non-return valve to prevent backflow during modulation.",
        "A resilient seat sluice valve to prevent cavitation during low flow."
      ],
      "correctIndex": 1,
      "explanation": "Butterfly valves are specifically recommended for pipes above $300\\text{mm}$ when modulation or throttling is required.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    },
    {
      "prompt": "When installing a new valve on an existing uPVC pipeline, what is the critical step taken immediately after cutting the pipe section and before positioning the valve?",
      "options": [
        "Butt weld a stub end and backing ring to the uPVC pipe ends.",
        "Slide a maxi fit adaptor onto one end of the cut pipe.",
        "Apply a solvent cement to the valve flange to ensure a watertight seal.",
        "Fill the valve box with clean sand to support the weight of the valve."
      ],
      "correctIndex": 1,
      "explanation": "The procedure for uPVC involves sliding a mechanical adaptor (maxi fit) onto the pipe to facilitate the connection to the valve flange.",
      "subjectId": "water",
      "sectionId": "valves",
      "sectionName": "Valves & Fire Hydrants"
    }
  ],
  "water.metering": [
    {
      "prompt": "According to international best practices for mechanical water meters, what is the standard minimum straight run of unobstructed pipe required upstream and downstream of the meter?",
      "options": [
        "$10D$ upstream and $5D$ downstream",
        "$5D$ upstream and $10D$ downstream",
        "$15D$ upstream and $10D$ downstream",
        "$3D$ upstream and $3D$ downstream"
      ],
      "correctIndex": 0,
      "explanation": "This standard configuration ensures that hydraulic turbulence from fittings is minimized, allowing for a stabilized velocity profile as water enters the meter.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "When installing an electromagnetic water meter, why is it recommended to avoid the highest point in a pipe system?",
      "options": [
        "To prevent air bubbles from collecting and impacting electrode measurement",
        "To reduce the risk of sediment and sludge covering the electrodes",
        "To ensure the meter is grounded to metal pipes correctly",
        "To maintain a wetted perimeter of exactly $0.5$"
      ],
      "correctIndex": 0,
      "explanation": "Air bubbles tend to migrate to high points, and their presence at the electrodes can cause measurement errors or signal loss.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "If a strainer is not installed ahead of a meter on a line known to carry sediments, how should the upstream straight pipe requirement be adjusted?",
      "options": [
        "Increase the upstream requirement to $15D$",
        "Decrease the upstream requirement to $5D$",
        "Keep the requirement at $10D$ but double the downstream run",
        "Install an air relief valve exactly $2D$ upstream instead"
      ],
      "correctIndex": 0,
      "explanation": "In the absence of a strainer to break up turbulence and manage debris, a longer straight run is necessary to ensure flow stability.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "In the GWCL Standard Operating Procedures, what is the recommended installation height for a water meter above ground level to prevent it from being buried?",
      "options": [
        "At least $100\\text{ mm}$",
        "Exactly $500\\text{ mm}$",
        "At least $18\\text{ inches}$",
        "Between $200\\text{ mm}$ and $300\\text{ mm}$"
      ],
      "correctIndex": 0,
      "explanation": "Maintaining this minimum height ensures the meter remains visible and accessible for reading and maintenance while avoiding soil accumulation.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "When sizing a meter for a new service connection, what is the standard 'scaling rule' used to maintain pressure gradients?",
      "options": [
        "The meter must be at least one standard size smaller than the service lateral",
        "The meter must be the exact same size as the main it taps into",
        "The service lateral must be at least two sizes smaller than the meter",
        "The meter must be $1.5$ times the diameter of the service lateral"
      ],
      "correctIndex": 0,
      "explanation": "This rule prevents bottlenecking and ensures that the meter operates within a range that maintains proper system pressure.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "What is the primary function of a bypass meter installed on a fire service detector check valve assembly (DCVA)?",
      "options": [
        "To detect unauthorized domestic water use through the fire line",
        "To measure the high-volume fire flow during an emergency",
        "To regulate the pressure of the water entering the building's sprinklers",
        "To provide a backup source of water if the domestic meter fails"
      ],
      "correctIndex": 0,
      "explanation": "Since fire lines are not normally metered for high flows to avoid discouraging sprinkler use, a small bypass meter is used to catch low-flow domestic draw.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "For a 'Mechanical Meter Installation (DN50 and Above)', what specific component is required immediately upstream of the $5D$ spacer?",
      "options": [
        "Strainer",
        "Pressure Reducing Valve",
        "Air Relief Valve",
        "Non-return valve"
      ],
      "correctIndex": 0,
      "explanation": "A strainer protects the mechanical turbine or piston components from damage by debris, which is critical for larger, expensive meters.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "When installing an electromagnetic meter on a plastic or lined metal pipe, what additional equipment is required for proper operation?",
      "options": [
        "Grounding rings at both ends",
        "Bonding straps pre-mounted to the pipe",
        "A steel swanneck reducer",
        "An upstream air relief valve"
      ],
      "correctIndex": 0,
      "explanation": "Since plastic is non-conductive, grounding rings are necessary to provide an electrical path that protects the flow signal from stray noise.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "According to the Santa Cruz County guidelines, what should be placed at the bottom of an outdoor meter pit to assist with drainage?",
      "options": [
        "$6$ to $12\\text{ inches}$ of gravel",
        "A $400\\text{ mm}$ thick concrete slab",
        "A waterproof insertion rubber sheet",
        "Fine sand and topsoil"
      ],
      "correctIndex": 0,
      "explanation": "Gravel facilitates drainage and prevents the meter and its register from becoming submerged in standing water.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "Which sizing method involves converting plumbing fixtures into units that are then translated to a flow rate via Hunter's Curve?",
      "options": [
        "Water Supply Fixture Unit (WSFU) Method",
        "Direct Demand Estimation",
        "Full Pipe Velocity Scaling",
        "Nominal Diameter Ratioing"
      ],
      "correctIndex": 0,
      "explanation": "This common method assigns values to each fixture type to estimate peak demand for accurate meter selection.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "In a 'Mechanical Meter Installation (Below DN50)', what is the purpose of the swanneck component?",
      "options": [
        "To elevate the meter assembly and facilitate connection to the service line",
        "To serve as a $10D$ upstream straight run",
        "To ground the meter to the plastic service pipe",
        "To house the upstream strainer"
      ],
      "correctIndex": 0,
      "explanation": "The swanneck allows the meter to be positioned correctly relative to the stopcock and the customer's internal plumbing.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "What is the recommended range for the vertical distance between the face of a meter and the vault lid in an outdoor pit?",
      "options": [
        "$18$ to $24\\text{ inches}$",
        "$10$ to $15\\text{ pipe diameters}$",
        "$1200\\text{ mm}$ minimum",
        "$3$ to $5\\text{ feet}$"
      ],
      "correctIndex": 0,
      "explanation": "This depth protects the meter from frost while ensuring it remains shallow enough for easy reading and maintenance.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "When applying gaskets to an electromagnetic meter, what is the maximum recommended thickness to ensure a proper seal without damaging the sensor?",
      "options": [
        "$6\\text{ mm}$",
        "$1\\text{ inch}$",
        "$10D$",
        "$0.5\\text{ mm}$"
      ],
      "correctIndex": 0,
      "explanation": "The guidelines specify a thickness range of $1$ to $6\\text{ mm}$ depending on gaps and tolerances to ensure a smooth, leak-free connection.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "What is the consequence of 'oversizing' a water meter for a commercial building?",
      "options": [
        "The meter will fail to accurately register low-flow periods and leaks",
        "The building will experience significant pressure drops at peak demand",
        "The water district will be unable to install a backflow preventer",
        "The meter will require maintenance every $10$ years instead of $5$"
      ],
      "correctIndex": 0,
      "explanation": "Large meters have higher minimum flow thresholds; flows below these thresholds (like minor leaks) are not captured by the register.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "According to GWCL procedures, if a pipe size is $50\\text{ mm}$ ($2\\text{ inches}$), what size meter should be installed?",
      "options": [
        "$40\\text{ mm}$",
        "$50\\text{ mm}$",
        "$32\\text{ mm}$",
        "$75\\text{ mm}$"
      ],
      "correctIndex": 0,
      "explanation": "The procedural table indicates that the meter size should be one step smaller than the pipe size for this diameter.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "An installer is placing a $DN80$ mechanical turbine meter. Due to vault constraints, a backflow prevention device is situated 4 pipe diameters upstream of the meter. According to international best practices, what is the most likely consequence of this configuration?",
      "options": [
        "The meter will experience measurement errors due to distorted velocity profiles from hydraulic turbulence.",
        "The meter will function correctly as long as a strainer is placed at the $4D$ mark.",
        "The meter will over-register the flow because the backflow device increases the wetted perimeter to greater than 1.",
        "The meter will be protected from wear because the backflow device acts as a flow straightener."
      ],
      "correctIndex": 0,
      "explanation": "Mechanical meters are sensitive to turbulence from upstream fittings like backflow devices, requiring a minimum of $10D$ of straight pipe to stabilize the flow profile.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "During the installation of an electromagnetic flow meter in a horizontal pipeline, how must the electrodes be oriented to ensure accurate long-term measurement?",
      "options": [
        "The electrodes must be positioned horizontally so they are not at the very top or bottom of the pipe.",
        "The electrodes should be at the top of the pipe to avoid interference from sediment deposits.",
        "The electrodes should be at the bottom of the pipe to ensure they remain fully submerged at all times.",
        "The orientation is irrelevant for electromagnetic meters as they use a magnetic field rather than mechanical rotation."
      ],
      "correctIndex": 0,
      "explanation": "This orientation prevents air bubbles at the top or mud/sludge at the bottom from covering the electrodes and impacting the signal.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "A commercial project has a calculated peak demand of $52\\text{ GPM}$ based on $87\\text{ WSFUs}$. The contractor wants to install a $2\\text{-inch}$ meter (safe range $8-130\\text{ GPM}$) instead of a $1\\text{ } 1/2\\text{-inch}$ meter (safe range $5-80\\text{ GPM}$). Why is the $1\\text{ } 1/2\\text{-inch}$ meter the better engineering choice?",
      "options": [
        "The $2\\text{-inch}$ meter may fail to accurately register low-flow periods or leaks because $52\\text{ GPM}$ is near the bottom of its safe range.",
        "The $2\\text{-inch}$ meter will cause a significant pressure drop because it has a higher minimum continuous flow requirement.",
        "The $1\\text{ } 1/2\\text{-inch}$ meter is required to match a $1\\text{-inch}$ service lateral for proper scaling.",
        "The $2\\text{-inch}$ meter is incompatible with the Hunter's Curve conversion for flush-tank fixtures."
      ],
      "correctIndex": 0,
      "explanation": "Meters should be sized so normal operating flow is in the middle of the safe range; over-sizing leads to unrecorded low flows and higher capacity fees.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "According to international standards, when is it mandatory to increase the straight pipe run upstream of a mechanical meter from $10D$ to $15D$?",
      "options": [
        "When the pipeline is carrying sediments and an upstream strainer has been omitted.",
        "When the meter is an ultrasonic type instead of a mechanical displacement type.",
        "When the meter is installed in a vertical orientation with a free outlet.",
        "When the service connection is the same size as the water main it taps into."
      ],
      "correctIndex": 0,
      "explanation": "Best practices dictate an increase to $15D$ to allow for flow stabilization when a strainer is not present to help condition the water.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "In a $DN50$ and above mechanical meter installation, what is the specific purpose and placement of the $5D$ spacer?",
      "options": [
        "It is a flanged spacer installed upstream of the meter, following the strainer, to provide unobstructed flow.",
        "It is a plain-end spacer installed downstream of the meter to prevent backflow from the non-return valve.",
        "It is used to bridge the gap between the swan neck and the safety valve.",
        "It serves as a grounding ring for electromagnetic meters to reduce stray electrical noise."
      ],
      "correctIndex": 0,
      "explanation": "The $5D$ spacer ensures the required straight run is maintained between the strainer/valves and the meter inlet.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "What is the recommended grounding procedure for an electromagnetic meter being installed in a system that utilizes a combination of metal and plastic pipes?",
      "options": [
        "Use bonding/grounding straps for the metal pipe sections and optional grounding rings for the plastic sections.",
        "Grounding is only required for the metal segments, as plastic is non-conductive and does not carry electrical noise.",
        "The sensor must be grounded using a single vertical pipe stand anchored in concrete.",
        "Grounding rings must be installed on both sides regardless of pipe material to ensure a wetted perimeter of 1."
      ],
      "correctIndex": 0,
      "explanation": "This hybrid approach ensures the sensor body is grounded to protect the flow signal from stray electrical noise across different materials.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "When constructing a meter vault for a commercial connection, which feature is required to allow for maintenance and testing without interrupting water service to the building?",
      "options": [
        "A bypass line equipped with a locked valve.",
        "A check valve located exactly $5D$ downstream of the meter.",
        "A non-resettable register head with a memory capability.",
        "A $DN50$ swan neck to elevate the meter above the gravel bed."
      ],
      "correctIndex": 0,
      "explanation": "Bypass lines allow water to flow around the meter during servicing, and locking the valve prevents unauthorized or unmetered use.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "According to the Santa Cruz County specifications, what is the 'Preferred Flow Meter Installation Design' regarding the location of filtration systems?",
      "options": [
        "The meter should be installed downstream of the filtration system to protect the meter from wear.",
        "The meter should be installed upstream of the filtration system to capture total raw water production.",
        "The meter and filtration system must be manifolded in parallel to allow for simultaneous backwashing.",
        "The meter must be installed exactly $10D$ upstream of any sand filter to avoid backpressure."
      ],
      "correctIndex": 0,
      "explanation": "Placing the meter after filters ensures that abrasive particles or debris are removed before they can damage the internal components of the meter.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "To be considered 'functional' under local environmental health requirements, an existing production meter must be accurate within what percentage range?",
      "options": [
        "$\\pm 5\\%$",
        "$\\pm 1.5\\%$",
        "$\\pm 0.375\\%$",
        "$\\pm 10\\%$"
      ],
      "correctIndex": 0,
      "explanation": "This specific tolerance is the standard for determining if an existing source production meter is operational and accurate enough for use.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    },
    {
      "prompt": "A technician is installing a mechanical meter below $DN50$. According to the step-by-step procedure, what is the final step before backfilling?",
      "options": [
        "Running water through the meter to verify it is functioning properly.",
        "Covering the safety valve with a protective kit.",
        "Applying thread tape to the faucet sockets.",
        "Coupling the service line to the male adapter."
      ],
      "correctIndex": 0,
      "explanation": "Verification of functionality is the final check to ensure the installation was successful and there are no leaks or obstructions.",
      "subjectId": "water",
      "sectionId": "metering",
      "sectionName": "Water Meter Installation"
    }
  ],
  "water.connections": [
    {
      "prompt": "What is the maximum allowable length for a New Service Connection (NSC) before a mains extension is required?",
      "options": [
        "120 meters",
        "50 meters",
        "180 meters",
        "200 meters"
      ],
      "correctIndex": 0,
      "explanation": "The standard specifies that the maximum length of an NSC should be 120m to ensure service standards are met through necessary mains extensions.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "Who is responsible for the installation and maintenance of internal service lines up to the property boundary?",
      "options": [
        "The utility provider (GWCL)",
        "The consumer",
        "The municipal government",
        "Pre-qualified private contractors only"
      ],
      "correctIndex": 1,
      "explanation": "Guidelines state that consumers are responsible for laying and maintaining the internal service lines within their own premises up to the boundary.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "What is the minimum required depth for a New Service Connection pipe installation?",
      "options": [
        "0.30 meters",
        "0.45 meters ($18$ inches)",
        "1.00 meter",
        "1.50 meters"
      ],
      "correctIndex": 1,
      "explanation": "The standard operating procedure requires a minimum depth of 0.45m ($18$ inches) to protect the service line, depending on diameter.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "Within how many working days must the NSC Estimator conduct an inspection after the completion of Form A?",
      "options": [
        "2 working days",
        "5 working days",
        "10 working days",
        "15 working days"
      ],
      "correctIndex": 1,
      "explanation": "The procedure dictates that the NSC Estimator must follow up with an inspection within 5 working days of the application completion.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "According to the procedure, how many working days does the utility have to carry out the physical service connection after the customer has made payment?",
      "options": [
        "5 working days",
        "10 working days",
        "20 working days",
        "30 working days"
      ],
      "correctIndex": 1,
      "explanation": "The standard timeline for effecting a service connection is within 10 working days from the date the customer pays the invoice.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "When tapping a water main for a new connection, what is the minimum distance required from an existing tapping point?",
      "options": [
        "1 meter",
        "2 meters",
        "5 meters",
        "0.5 meters"
      ],
      "correctIndex": 1,
      "explanation": "The operating procedure requires maintaining a minimum distance of 2m from existing tapping points to prevent pipe weakness.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "What critical step must be performed immediately after coupling the male coupling to the service line but before installing the meter?",
      "options": [
        "Apply a second layer of backfill",
        "Flush the service line",
        "Seal the pipe with insertion rubber",
        "Install the 6-inch guard pipe"
      ],
      "correctIndex": 1,
      "explanation": "The stalk of the ferrule must be opened to flush the service line to remove debris that could damage the water meter.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "In the event that a service connection requires a road crossing, which entity's permit must the district ensure the customer acquires?",
      "options": [
        "Department of Urban Roads (DUR)",
        "Environmental Protection Agency (EPA)",
        "Local Police Department",
        "Ministry of Water Resources"
      ],
      "correctIndex": 0,
      "explanation": "Road crossings involve public infrastructure, requiring a specific permit from the DUR to ensure safety and proper restoration.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "Which component is specified to be installed with 6-inch caps to protect the safety valve and water meter?",
      "options": [
        "HDPE sleeves",
        "Guard pipes",
        "Sluice valves",
        "Split sleeves"
      ],
      "correctIndex": 1,
      "explanation": "The procedure requires fixing 6-inch guard pipes with caps over the safety valve and meter to provide physical protection.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "If a region uses casual labor for a new service connection, what are they strictly limited to performing?",
      "options": [
        "Tapping the mains",
        "Meter installation and calibration",
        "Excavation and backfilling only",
        "Laying the service pipe and joints"
      ],
      "correctIndex": 2,
      "explanation": "The guidelines allow casual labor for non-technical tasks like excavation and backfilling, while authorized staff handle the plumbing.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "What is the standard vertical distance range between the face of a water meter and the top of the meter pit lid in an outdoor setting?",
      "options": [
        "6 to 12 inches",
        "18 to 24 inches",
        "36 to 48 inches",
        "exactly 12 inches"
      ],
      "correctIndex": 1,
      "explanation": "Best practices dictate that the face of the meter should be 18 to 24 inches from the ground surface or lid for accessibility and protection.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "When a prospective customer applies for an NSC, which of the following must be submitted alongside the application to the district office?",
      "options": [
        "A certified bank statement",
        "A copy of an approved site plan",
        "A list of all plumbing fixtures in the building",
        "The previous owner's water bill"
      ],
      "correctIndex": 1,
      "explanation": "An approved site plan is required to help the utility locate the property and plan the connection route.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "During the connection of an NSC, what tool must be used for tightening the nipples, sockets, and stopcocks?",
      "options": [
        "Adjustable crescent wrench",
        "Pipe wrench",
        "Impact driver",
        "Hand tightening only"
      ],
      "correctIndex": 1,
      "explanation": "The standard procedure explicitly states that all tightening of nipples and stopcocks shall be done using a pipe wrench.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "Which component is used to connect the internal pipe network to the safety valve/meter assembly?",
      "options": [
        "Swan neck",
        "VJ Coupling",
        "Sluice valve",
        "Strainer"
      ],
      "correctIndex": 0,
      "explanation": "The swan neck is the standard fitting used to bridge the connection between the utility's meter assembly and the customer's internal line.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "What is the primary factor used to determine the specific size of a New Service Connection?",
      "options": [
        "The width of the road being crossed",
        "The estimated demand of the consumer",
        "The distance from the nearest fire hydrant",
        "The total square footage of the lot"
      ],
      "correctIndex": 1,
      "explanation": "The guidelines state the size of the NSC is dependent on the estimated water demand to ensure adequate flow for the customer.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "A developer submits a site plan for a new commercial property where the required connection point is $145\\text{ m}$ from the existing water main. Based on the New Service Connection (NSC) standards, how should the utility proceed?",
      "options": [
        "The utility must first carry out a mains extension to reduce the connection distance to the $120\\text{ m}$ limit.",
        "The developer is responsible for laying the entire length as an internal service line since it exceeds standard limits.",
        "The NSC Estimator should apply a distance surcharge to the invoice to cover the extra $25\\text{ m}$ of piping.",
        "A larger diameter pipe must be specified for the service connection to compensate for the friction loss over $145\\text{ m}$."
      ],
      "correctIndex": 0,
      "explanation": "SOP states that the maximum length of an NSC is $120\\text{ m}$, and it is the utility's responsibility to extend the mains to adhere to this distance.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "During the installation of a new service connection, a field technician identifies an existing tapping point on the main. To maintain structural integrity and follow SOP, what is the minimum distance required from the existing tap to the new connection?",
      "options": [
        "$2.0\\text{ m}$",
        "$1.0\\text{ m}$",
        "$5.0\\text{ m}$",
        "$0.45\\text{ m}$"
      ],
      "correctIndex": 0,
      "explanation": "The operating procedure for water connections specifically requires maintaining a minimum distance of $2.0\\text{ m}$ from any existing tapping point.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "A plumbing engineer calculates a total of $87$ Water Supply Fixture Units (WSFU) for an office building using the Uniform Plumbing Code. Hunter's Curve converts this to approximately $52\\text{ GPM}$. Which domestic water meter size is the most appropriate according to AWWA standards and cost-efficiency guidelines?",
      "options": [
        "$1\\text{-}1/2\\text{ inch}$",
        "$1\\text{ inch}$",
        "$2\\text{ inch}$",
        "$3/4\\text{ inch}$"
      ],
      "correctIndex": 0,
      "explanation": "A $1\\text{-}1/2\\text{ inch}$ meter has a safe operating range of $5\\text{ to }80\\text{ GPM}$, which comfortably covers the $52\\text{ GPM}$ peak without being excessively oversized.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "A prospective customer pays for their NSC invoice on a Monday. If there are no public holidays, by which day should the connection be completed to adhere to the GWCL standard procedure?",
      "options": [
        "The Monday two weeks after payment.",
        "The Friday of the same week.",
        "The Wednesday of the following week.",
        "$30$ days from the date of payment."
      ],
      "correctIndex": 0,
      "explanation": "The procedure specifies that the service connection must be carried out within $10$ working days from the date of payment.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "When completing a water connection that involves a road crossing, which of the following describes the correct distribution of responsibility for permitting and installation?",
      "options": [
        "The customer must acquire the permit from the Department of Urban Roads, while the District office facilitates the process.",
        "The utility is solely responsible for obtaining the road crossing permit as it is part of the public infrastructure work.",
        "The pre-qualified private contractor must obtain the permit as a condition of their registration with the utility.",
        "No permit is required if the connection is made using trenchless technology like horizontal directional drilling."
      ],
      "correctIndex": 0,
      "explanation": "According to the procedure, the District ensures the customer acquires the permit and may facilitate it, but the primary permit acquisition lies with the customer.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "In the sequence of operating procedures for a water connection, at which point should the technician flush the service line to remove debris before final assembly?",
      "options": [
        "After fixing the male coupling and opening the stalk of the ferrule, but before fixing the stop cork.",
        "Immediately after tapping the main and before attaching the male coupling.",
        "Only after the water meter and safety valve are installed to verify the complete system.",
        "After the internal pipe network is joined to the swan neck to ensure the entire house line is clean."
      ],
      "correctIndex": 0,
      "explanation": "The sequence is: male coupling -> couple to service line -> open ferrule stalk to flush -> fix stop cork.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "A new service connection is being made to a building in an area known to contain legacy lead service lines. According to international best practices (AWWA C810), what is the utility's specific obligation in this scenario?",
      "options": [
        "The utility must manage the replacement and subsequent flushing of the lead service lines to protect public health.",
        "The utility must install a specialized lead-filter at the meter to mitigate potential leaching.",
        "The customer is responsible for lead abatement as it falls within the 'internal service line' category.",
        "The new connection must be deferred until the city completes a comprehensive lead-service-line replacement program for the entire district."
      ],
      "correctIndex": 0,
      "explanation": "AWWA C810 mandates that utilities manage the replacement of lead infrastructure when interfacing with new connections to ensure water safety.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "When installing a new service lateral for a $2\\text{ inch}$ domestic meter, what is the critical requirement regarding the service lateral diameter?",
      "options": [
        "The service lateral must be at least $2\\text{ inches}$ to match the meter diameter.",
        "The lateral should be $1\\text{ inch}$ smaller than the meter to increase velocity for better registration.",
        "The lateral size is irrelevant as long as the tapping point on the main is $2\\text{ inches}$.",
        "The lateral must be exactly $0.45\\text{ m}$ in diameter to comply with depth-to-width ratio safety rules."
      ],
      "correctIndex": 0,
      "explanation": "Industry standards require the service lateral from the main to the meter to be sized to match or exceed the meter size.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "A utility technician is selecting a material for a corporation stop on a new pressurized main tap. Which materials are identified as industry standard for this application?",
      "options": [
        "Brass or bronze",
        "Carbon steel",
        "High-density polyethylene (HDPE)",
        "Ductile iron with Sch. 5 thickness"
      ],
      "correctIndex": 0,
      "explanation": "International best practices specify the use of brass or bronze for corporation stops due to their corrosion resistance and durability in underground service.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    },
    {
      "prompt": "For a large commercial meter located in an outdoor concrete vault, where must the meter face be positioned to ensure both frost protection and accessibility?",
      "options": [
        "$18\\text{ to }24\\text{ inches}$ below the vault lid.",
        "At a minimum depth of $0.45\\text{ m}$ to match the pipe burial depth.",
        "Flush with the ground level for easiest readability.",
        "Exactly $1\\text{ meter}$ below the lowest profile grade to match stream crossing standards."
      ],
      "correctIndex": 0,
      "explanation": "Best practices for outdoor settings require the meter face to be $18\\text{ to }24\\text{ inches}$ deep to prevent frost damage while remaining readable.",
      "subjectId": "water",
      "sectionId": "connections",
      "sectionName": "New Service Connections"
    }
  ]
});
