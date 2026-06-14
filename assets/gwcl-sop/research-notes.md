

## Q: Based on the imported hydrostatic-testing sources, what test pressures, hold durations and allowable make-up water / leakage criteria are standard for pressure-testing water mains, and where do they go beyond the GWCL SOP?

Continuing conversation c99ca657...
Answer:
For hydrostatic pressure testing of water mains, standard test pressures, hold 
durations, and leakage criteria are typically governed by international 
standards like AWWA and BS EN 805. These standards often provide more 
quantitative rigor and material-specific testing phases than the currently 
outlined Ghana Water Company Limited (GWCL) SOP.

### **Standard Pressure-Testing Criteria**

#### **1. Test Pressures**
*   **AWWA Standards (C600/C605):** The standard test pressure is **1.5 times 
the normal system working pressure** at the lowest elevation of the test 
section, with a common **minimum of 150 psi** [1-3]. Some local specifications 
require a higher minimum of **160 psi or 175 psi** [4, 5].
*   **European Standard (BS EN 805):** For plastic systems, the System Test 
Pressure (STP) is calculated based on surge potential. If surge is calculated, 
it is the Maximum Design Pressure (MDP) plus 1 bar. If surge is not calculated, 
it is either **MDP x 1.5** or **MDP + 5 bar**, whichever is lower [6, 7].
*   **HDPE-Specific (PPI/ASTM):** Pressures typically range between **1.25 and 
1.5 times the Design Pressure Rating** of the lowest-rated component in the 
system [8, 9].

#### **2. Hold Durations**
*   **AWWA Standard Duration:** The test must be maintained for **at least 2 
continuous hours** [4, 10-12].
*   **HDPE Stabilization:** Due to the "creep" or viscoelastic expansion of 
HDPE, standards like ASTM F2164 require maintaining the test pressure for **4 
hours** before beginning the actual observation period [13, 14].
*   **European Standard:** Includes a preliminary phase where the pipe is 
pressurized and allowed to stabilize for **at least 12 hours (ideally 
overnight)** to let material creep settle [6, 7].

#### **3. Allowable Makeup Water / Leakage Criteria**
*   **Quantitative Allowance:** External standards do not expect "zero" makeup 
water but provide a formula to calculate an allowable volume. For Ductile Iron 
(DIP), the AWWA formula is:
    $$L = \frac{SD\sqrt{P}}{133,200}$$
    For PVC, a divisor of **148,000** is often used [15-18]. ($L$ is allowable 
leakage in gph, $S$ is length in feet, $D$ is diameter in inches, and $P$ is 
average test pressure) [15, 16].
*   **Visible Leaks:** Regardless of the calculated allowance, **all visible 
leaks must be repaired** to a watertight condition [12, 19-21].
*   **Pass/Fail for Rebound Method:** For HDPE, a "pass" is achieved if the 
pressure **remains stable or rises (rebounds)** over a 30- to 60-minute 
monitoring period following a rapid pressure reduction [22, 23].

### **Where Standards Go Beyond the GWCL SOP**

The GWCL SOP provides a foundational procedure, but external international 
standards expand on it in the following ways:

*   **Quantitative Formulas:** While the GWCL SOP instructs to "check for 
leakage" [24], external standards provide **precise mathematical formulas** to 
determine exactly how many gallons of makeup water are acceptable based on pipe 
length, diameter, and pressure [15-17].
*   **Extended Stabilization:** The GWCL SOP allows for a **3- to 4-hour 
expansion period** for HDPE [24]. In contrast, BS EN 805 recommends a **12-hour 
stabilization** period, noting that molecular creep in plastic can take 
significantly longer to settle [6, 7].
*   **Air Volume Assessment:** International standards for plastic pipe include 
a specific **"Phase 2" Air Volume Assessment** [25, 26]. This uses the bulk 
modulus of water and the pipe's modulus to mathematically verify that the volume
of air trapped in the line is **less than 1.2%**, ensuring that air 
compressibility does not mask a physical leak [25-27].
*   **Rigid Pressure Stability:** External standards define specific failure 
triggers, such as a **loss of more than 5 psi** during a 2-hour test [28, 29], 
whereas the GWCL SOP focuses on a total 8-hour limit for the entire process 
[30].
*   **Component Protection:** Standards like AWWA C600 specify that **valves 
should not be operated** at differential pressures exceeding their rated working
pressure during the test, which often requires specific bypass or 
pressure-reduction procedures [31].

Resumed conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4


## Q: What do the imported sources say about pressure management, DMAs and night-flow monitoring for reducing non-revenue water in African or developing-country utilities? Give concrete numbers where available.

Answer:
In Sub-Saharan Africa, water utilities face high levels of **Non-Revenue Water 
(NRW)**, often ranging from **40% to 60%** of system input [1]. This is composed
of physical "real losses" (leaks and bursts) and commercial "apparent losses" 
(theft and billing errors) [1]. International best practices emphasize **active 
pressure management**, the creation of **District Metered Areas (DMAs)**, and 
**night-flow monitoring** as the most cost-effective strategies for mitigation 
[2, 3].

### **Pressure Management and PRVs**
Many African systems rely on gravity feed from high-elevation reservoirs, 
leading to excessive static pressures (exceeding **60 to 70 meters of head**) 
during low-demand night hours [2]. Higher pressures directly drive higher leak 
flows and increase burst frequency [2].
*   **DMA Implementation:** Partitioning networks into hydraulically isolated 
DMAs with **Pressure-Reducing Valves (PRVs)** allows utilities to modulate 
pressure throughout the day [2, 3].
*   **Bulawayo, Zimbabwe Case Study:** In the Waterford area, the utility used a
PRV at the DMA inlet to reduce night pressure hotspots from **65 meters to below
35 meters** [4]. This intervention reduced the **Minimum Night Flow (MNF)** from
**13.8 L/s to 10.3 L/s**, resulting in an absolute **NRW reduction of 5%** and 
water savings of **110,376 m³/year** [4].

### **Digital Flow Monitoring and Smart Metering**
Traditional manual billing and passive leak detection are being replaced by 
digital interventions to address apparent losses and slow response times [5, 6].
*   **Kigali, Rwanda Case Study:** The utility (WASAC) deployed **500 ultrasonic
smart meters** using LoRaWAN technology across three districts [7]. These meters
provided real-time leakage alarms when continuous flow was detected downstream 
[7].
*   **Concrete Impact (Kigali):** Over six months, **NRW dropped from 42.7% to 
32.9%** (a 23% relative reduction) [8]. Additionally, the average **leak repair 
time fell from 10.0 days to 3.6 days** (a 64% reduction), and the billing 
recovery rate increased by **18%** [8].

### **Active Leakage Control and Strategic Targets**
Utilities are moving from "passive" control (repairing only visible leaks) to 
"active" leakage control involving continuous flow monitoring and aggressive 
audits [6].
*   **Cameroon:** The national utility (Camwater) historically practiced passive
control, with NRW estimated at **52.5%** [6].
*   **Kenya:** The Nairobi City Water and Sewerage Company (NCWSC) established a
strategic plan to reduce NRW from **40% to 16%**, investing **KShs 3.2 billion**
with a projected net revenue gain of **KShs 2.8 billion** [9].

### **The Intermittent Water Supply (IWS) Challenge**
A major obstacle in African networks is **Intermittent Water Supply**, which is 
often used to limit losses but actually increases risks [10].
*   **Infrastructure Damage:** Cyclic draining and refilling of pipes causes 
**transient water hammer** and joint fatigue, which accelerates bursts [10].
*   **Contamination:** During zero-pressure periods, sewage can seep into mains;
tap water in IWS systems can have fecal indicator levels up to **45 times 
higher** than in continuous supply systems [10].
*   **Metric Distortion:** IWS can deceptively reduce the reported volume of NRW
because leaks only occur when the system is pressurized; utilities must use a 
**"when-system-is-pressurized" (Tavg) adjustment** to accurately track 
performance [10].

Conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4 (turn 1)


## Q: What residual chlorine concentrations, contact times and bacteriological clearance steps do the sources specify for disinfecting repaired or new water mains (e.g. AWWA C651), and what should GWCL crews add to their routine?

Answer:
The globally recognized **ANSI/AWWA C651** standard provides rigorous protocols 
for disinfecting water mains that go significantly beyond the current GWCL SOP, 
particularly in terms of risk-based repair categories, precise chemical 
concentrations, and multi-stage bacteriological validation.

### **1. Disinfection Concentrations and Contact Times**
Standards vary by application method, emphasizing either a long hold with lower 
concentrations or a short hold with high concentrations:

*   **Continuous-Feed Method (Standard):**
    *   **Initial Dose:** Maintain a constant chlorine dose of at least **25 
mg/L** (some specify 50 mg/L) [1-3].
    *   **Hold Time:** **24 hours** [2, 4, 5].
    *   **Final Residual:** Must be at least **10 mg/L** at the end of the 
24-hour period [1, 4-6].
*   **Slug Method (For large/long mains):**
    *   **Concentration:** A "slug" of water containing **100 mg/L** free 
chlorine is moved slowly through the pipe [1, 7].
    *   **Contact Time:** All interior surfaces must be exposed to the slug for 
at least **3 hours** [1, 4, 7].
    *   **Residual Check:** Must remain above **50 mg/L** as the slug passes 
sampling points [4, 6, 8].
*   **Tablet/Granule Method:**
    *   **Initial Dose:** Designed to achieve **25–50 mg/L** [1, 9].
    *   **Hold Time:** **24 hours** (extended to **48 hours** if water 
temperature is below 41°F/5°C) [9-11].
*   **Spray and Swab Method (For repairs and connections):**
    *   **Concentration:** A **1% chlorine solution (10,000 mg/L)** applied 
directly to tools, fittings, and pipe ends [12-15].
    *   **Hold Time:** Generally no hold time required, but surfaces should be 
rinsed or flushed within **30 minutes** to prevent corrosion [12, 13, 16].

### **2. Bacteriological Clearance Steps**
AWWA standards require a multi-stage validation process that is more stringent 
than the single-sample approach:
*   **Consecutive Sampling:** Two consecutive sets of samples must be collected,
typically **24 hours apart** (some allow 16 hours), and both must show an 
absence of coliforms [17-20].
*   **Rest Period:** For the "Option B" sampling method, the water must sit in 
the pipe for at least **16 hours** undisturbed before taking two sets of samples
15 minutes apart while taps are running [20-22].
*   **Sampling Interval:** One set every **1,200 feet**, plus the end of the 
line and every branch longer than one pipe length [17, 22-24]. If the main was 
contaminated by trench water, the interval is reduced to every **200 feet** [14,
17, 23, 24].
*   **HPC Testing:** Standard Heterotrophic Plate Counts may be required; levels
must be **< 500 CFU/mL** or consistent with the existing distribution system 
[25-27].

### **3. What GWCL Crews Should Add to Their Routine**
Based on international best practices, GWCL crews should upgrade their routines 
in the following areas:

*   **Risk-Based Categorization:** Adopt the **Category 1, 2, and 3 repair 
classifications** [14, 28]. This allows crews to avoid unnecessary 
bacteriological testing for Category 1 (controlled repairs under pressure), 
while mandating extreme caution and boil-water advisories for Category 3 
(uncontrolled breaks with trench water intrusion) [14, 29].
*   **1% Swab Protocol:** Explicitly mandate that **all new fittings, valves, 
and hand tools** used in a repair be swabbed or sprayed with a **1% chlorine 
solution** immediately before installation [13, 30, 31].
*   **Two-Set Validation:** Move from a single bacteriological sample to **two 
consecutive sets** taken 16–24 hours apart to ensure no regrowth occurs after 
the initial flush [17, 19, 20].
*   **Scour Flushing Velocity:** Ensure a minimum flushing velocity of **3.0 
ft/sec (0.91 m/s)** before and after disinfection to physically remove 
particulates and biofilm that chlorine may not fully penetrate [14, 29, 32, 33].
*   **Formal Dechlorination:** Use reducing agents (like sodium thiosulfate or 
ascorbic acid) to neutralize heavily chlorinated water before discharging it 
into the environment or sewers, preventing ecological damage [23, 34-36].
*   **HPC Monitoring:** Incorporate Heterotrophic Plate Count testing for new 
mains, as these pipes may pass coliform tests while still harboring high levels 
of other bacteria [25, 26].

Conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4 (turn 1)


## Q: From the imported sources, what flushing velocities and methods (conventional vs unidirectional flushing) are recommended for distribution pipelines, and what are the trade-offs?

Answer:
The sources recommend specific flushing velocities and distinguish between two 
primary methods—**Conventional Flushing** and **Unidirectional Flushing 
(UDF)**—each with distinct operational trade-offs regarding water efficiency and
cleaning effectiveness.

### **Recommended Flushing Velocities**

Maintaining the correct velocity is critical to ensure that particulates and 
biological materials are physically removed from the pipe walls.

*   **Sediment and Mineral Scouring:** A minimum velocity of **3.0 feet per 
second (fps) (0.91 m/s)** is required to suspend and remove sand, silt, and 
loose deposits [1-3].
*   **Biofilm and Biomat Removal:** A higher velocity of **5.0 fps (1.52 m/s)** 
is preferred to successfully strip cohesive biological films (biofilm) adhering 
to the pipe interior [2, 4, 5].
*   **GWCL Standard:** The GWCL SOP specifies a flushing velocity of **0.8 m/s 
(~2.6 fps)** for 15 minutes to purge lines after repair or installation [6]. 
*   **Operational Limits:** Velocities below **1.0 fps** are considered a waste 
of water as they do not provide enough energy to clean the pipe [7]. Conversely,
velocities should generally stay **below 10 fps (3.0 m/s)** to prevent excessive
surge pressures or "water hammer" that can damage pipes and thrust restraints 
[7, 8].

### **Flushing Methods**

The sources categorize flushing into two distinct approaches:

1.  **Conventional Flushing:**
    *   **Description:** This is often a reactionary practice, typically 
performed in response to customer complaints by opening a fire hydrant for a few
minutes [9, 10]. 
    *   **Flow Dynamics:** Flow comes from multiple, haphazard directions toward
the open hydrant rather than being targeted [9, 11].

2.  **Unidirectional Flushing (UDF):**
    *   **Description:** A proactive, engineered program where specific valves 
are closed and designated hydrants are opened in a sequence to force water to 
flow in a single direction from the clean water source toward the system 
extremities [4, 12-14].
    *   **Flow Dynamics:** By isolating sections, the system's hydraulic energy 
is channeled into a single pipe run to maximize velocity [2, 15].

### **Comparison and Trade-offs**

| Feature | Conventional Flushing | Unidirectional Flushing (UDF) |
| :--- | :--- | :--- |
| **Water Efficiency** | Requires more water to clean because velocities are 
lower [11]. | Uses up to **40% less water** than conventional methods [2, 13, 
16]. |
| **Effectiveness** | Addresses symptoms (cloudy water) but often leaves biofilm
and deep sediment in place [4, 9]. | Achieving higher scouring velocities 
ensures the removal of mineral deposits and biological plaque [2, 4]. |
| **Planning Complexity** | Minimal; requires only a hydrant wrench [9]. | 
Requires detailed planning, hydraulic models, and systematic valve operation 
sequences [4, 12]. |
| **Water Quality** | Flow can be haphazard, potentially drawing dirty water 
from other areas [9, 12]. | Sequences from the source outward ensure clean water
is always used to flush the main [2, 13]. |
| **Asset Maintenance** | Provides limited diagnostic value. | Allows for 
simultaneous preventative maintenance, such as exercising valves and hydrants 
[17, 18]. |

**Large Diameter Trade-off:** For mains **24 inches or larger**, high-velocity 
flushing may not be practical due to the massive volume of water required; in 
these cases, sources allow for **broom-sweeping** or mechanical cleaning of the 
interior as an alternative [19-21].

Conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4 (turn 1)


## Q: What do the sources say about water meter accuracy classes, starting flows and sizing (ISO 4064 / OIML R49), meter selection by demand, and installation requirements (straight lengths, orientation) — and what should GWCL add to its meter installation SOP?

Answer:
International best practices for water metering emphasize precise sizing using 
standardized demand methodologies, strict adherence to hydraulic installation 
conditions (straight lengths and orientation), and the selection of meter 
technologies based on specific consumption profiles to minimize "apparent 
losses" and detect leaks.

### **1. Accuracy Classes and Starting Flows**
While the sources do not explicitly use the "ISO 4064" or "OIML R49" 
nomenclature in the provided snippets, they detail the accuracy and registration
requirements that define those standards:
*   **Acceptable Accuracy:** New meters are expected to maintain a tolerance of 
**$\pm 1.5\%$ to $\pm 2.0\%$** at normal and high flows [1, 2]. For low-flow 
limits (the "starting flow" or $Q_1$ range), a wider tolerance of **$\pm 
5.0\%$** is acceptable [1].
*   **Starting Flow Hazards:** Oversizing a meter significantly raises its 
starting flow threshold [3, 4]. For instance, a 2-inch meter typically only 
registers accurately down to **8 GPM**, meaning smaller leaks or low-demand 
night usage go entirely unmeasured [4, 5].
*   **Verification:** Meters should be tested at minimum, maximum, and normal 
flow rates before shipment [2]. Production meters should be accurate to within 
**+/- 5%** over their lifespan to be considered functional [6].

### **2. Meter Sizing and Selection by Demand**
The sources advocate for a transition from "pipe-size matching" to **engineered 
demand sizing**:
*   **The Fixture Unit Method (WSFU):** Meters should be sized by counting all 
plumbing fixtures and using **Hunter’s Curve** to convert them into a peak flow 
rate in Gallons per Minute (GPM) [7-9].
*   **Demand Ranges:** Meters are categorized by demand [1, 10]:
    *   **Residential (Small):** 5/8” to 1” meters for flows of 1–50 GPM.
    *   **Commercial (Medium):** 1-1/2” to 2” meters for 5–160 GPM.
    *   **Industrial (Large):** 3” and larger for 15–1,000+ GPM.
*   **Scaling Rule:** A standard rule for network hydraulics is that a service 
connection should be **at least one standard size smaller** than the main, and 
the meter should be at least one size smaller than the service lateral [11, 12].
*   **Oversizing Risks:** Utilities lose revenue when meters are oversized 
because they fail to capture low-flow events and lead to undetected leakage [3, 
5]. Normal operating flow should fall in the **middle of a meter's safe 
operating range**, not at the bottom [4].

### **3. Installation Requirements**
Proper installation is critical to prevent hydraulic turbulence from distorting 
meter readings:
*   **Straight Pipe Lengths (Upstream/Downstream):**
    *   Mechanical meters (Turbine, Propeller) generally require **10 times the 
pipe diameter (10D) upstream** and **5 times the diameter (5D) downstream** [1, 
13, 14].
    *   If no upstream strainer is used, the upstream requirement increases to 
**15D** [13, 14].
    *   Production meters may require up to **15D upstream and 10D downstream** 
[15].
*   **Orientation:** 
    *   Most residential and commercial meters should be installed in a 
**horizontal position** for optimal accuracy [16]. 
    *   **Electromagnetic meters** are often installed in **vertical or 
inclined** pipes to minimize deposits and wear [17, 18].
    *   For electromagnetic sensors, electrodes must be positioned at the 
**sides**, not the top (where air bubbles occur) or bottom (where sediment 
coverage occurs) [17, 18].
*   **Environmental Protection:** Meters should be housed in pits or vaults 
where the register face is **18 to 24 inches** below the lid to protect against 
frost and ensure readability [19, 20]. Pits must have **6 to 12 inches of 
gravel** at the bottom for drainage [16, 21].

### **What GWCL Should Add to Its Meter Installation SOP**
Based on these international standards, GWCL should consider the following 
updates to its current Section 06 SOP:

*   **Adopt the WSFU Methodology:** Explicitly mandate that estimators use the 
**Water Supply Fixture Unit (WSFU) / Hunter’s Curve** calculation for new 
connections rather than relying solely on the diameter of the service pipe [7, 
8].
*   **Increase Upstream Straight Runs:** The current GWCL SOP specifies a **5D 
spacer** upstream for mechanical meters [22]. This should be updated to a 
**minimum of 10D** to align with international best practices and reduce 
measurement error from turbulence [1, 13].
*   **Mandatory Bypass for Bulk Meters:** Include a requirement for a **bypass 
line with a locked isolation valve** for all commercial and industrial 
connections (DN50 and above) to allow for maintenance or meter replacement 
without service interruption [21, 23].
*   **Meter Pit Drainage Standards:** Add requirements for meter pits to include
a **gravel base (150mm–300mm)** and ensure the meter register is maintained at a
set depth (e.g., 450mm–600mm) below the lid for protection and accessibility 
[16, 19, 21].
*   **Upstream Strainer Enforcement:** While the SOP mentions strainers [24], it
should explicitly state that if a strainer is not installed, the **upstream 
straight length must be increased to 15D** [13].
*   **Anti-Tamper Seals:** Require the use of **seal wire holes** on register 
bonnet screws and flange bolts to mitigate apparent losses from unauthorized 
tampering [2, 25].

Conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4 (turn 1)


## Q: What best practices do the sources give for new service connections and road crossings (tapping under pressure, casing/sleeve pipes, depth of cover, marking), and for preventing illegal connections?

Answer:
Best practices for new service connections and road crossings focus on 
standardized demand sizing, protective sleeve installation, and the use of 
digital technology to mitigate tampering.

### **New Service Connections (NSC)**
*   **Engineering Sizing:** Connections should be sized using the **Water Supply
Fixture Unit (WSFU) / Hunter’s Curve** method to convert building fixtures into 
a peak flow rate in Gallons per Minute (GPM) [1]. 
*   **Scaling Rule:** A standard rule for system hydraulics is that an NSC must 
be **at least one standard size smaller** than the main it taps, and the meter 
should be one size smaller than the service lateral [2]. For example, the 
minimum size for a new residential lateral is often 1 inch with a 3/4-inch meter
[2].
*   **Length and Depth:** The GWCL SOP limits the maximum length of an NSC to 
**120 meters** and requires a minimum burial depth of **0.45 meters (18 
inches)** [3, 4].
*   **Materials:** Standard connections involve tapping the main and installing 
a **brass or bronze corporation stop** [5].

### **Road Crossings and Casing/Sleeves**
*   **Permitting:** Before any excavation, utilities must obtain **road crossing
permits** from the relevant agencies (e.g., Department of Urban Roads in Ghana) 
[6, 7].
*   **Protective Sleeves:** For crossings under asphalt or concrete, **sleeves 
or ducts** of appropriate sizes must be installed prior to paving to avoid 
future road cutting for repair works [8]. For shallow watercourses or ditches, 
**HDPE sleeves** are recommended to protect the pipe [9].
*   **Minimum Cover:** Main lines crossing under infrastructure should maintain 
a minimum cover of **1.0 meter** from the lowest profile grade [9].

### **Tapping Under Pressure**
*   **Standard Method:** Connections to the active distribution system should be
made by **tapping the pressurized main** [5]. Maintaining positive pressure 
during the connection prevents the intrusion of groundwater, soil, and potential
contaminants [10, 11].
*   **Component Testing:** Before making the tap, the **tapping sleeve or 
saddle** should be air-tested according to the manufacturer’s recommendations 
[12]. Additionally, the sleeve and valve assembly should undergo a hydrostatic 
pressure test (typically 15 minutes) prior to the tap being executed [13, 14].

### **Infrastructure Marking**
*   **Marker Placement:** Marker posts should be installed along pipelines every
**200 meters** (unless the line follows a permanent road) and specifically at 
**road crossings**, sluice valves, and hydrants [15].
*   **Data Requirements:** Markers must display the **asset type, size, 
material, pipe ID, and burial depth**, as well as the slope between that marker 
and the next [15].

### **Preventing Illegal Connections and Tampering**
*   **Advanced Metering Infrastructure (AMI):** Transitioning to **ultrasonic 
smart meters** with LoRaWAN wireless technology allows utilities to detect 
illegal connections through real-time leakage alarms and **reverse flow 
detection** [16].
*   **Physical Anti-Tamper Measures:** 
    *   Meters should be equipped with **seal wire holes** on register bonnet 
screws and flange bolts to provide visual evidence of tampering [17, 18].
    *   Valves used for commercial or industrial bypasses should remain 
**locked** to prevent unauthorized usage [19].
*   **Active Auditing:** Utilities should move from passive repair (fixing only 
visible leaks) to active leakage control, which includes **aggressive illegal 
connection audits** and continuous flow monitoring [20].
*   **Strategic Location:** Locating meters at the **curb or property line** in 
accessible vaults makes them easier for utility personnel to inspect for 
unauthorized modifications [5, 19].

Conversation: c99ca657-8ba6-4dc8-82c4-78da9ae870e4 (turn 1)
