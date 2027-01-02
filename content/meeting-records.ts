/** One thing a public body took up: the agenda line, and for a past meeting what came of it. */
export interface MeetingItem {
  topic: string;
  outcome?: string;
}

/** What goes inside each agenda and set of minutes, by the id of the meeting in content/meetings. */
export const meetingItems: Record<string, MeetingItem[]> = {
  "council-regular-aug-2026": [
    { topic: "Consent agenda: routine bills, two right-of-way permits and the library roof repair invoice" },
    { topic: "Progress report: Bridge Street resurfacing, including the detour and bus stop changes" },
    { topic: "Reports from the finance, public safety and parks committees" },
  ],
  "planning-commission-aug-2026": [
    { topic: "Public hearing: rezoning application on Maple Avenue, from single-family to neighborhood mixed use" },
    { topic: "Preliminary site plan: Riverside Drive mixed-use development, including parking and the river path" },
    { topic: "Staff report on applications received this month" },
  ],
  "parks-board-aug-2026": [
    { topic: "Recreation program schedule for next quarter, with fees and the number of places in each class" },
    { topic: "Eastside Trail extension: progress, tree planting and the crossing at Oak Avenue" },
    { topic: "Requests for benches and shade at Riverside Park" },
  ],
  "stormwater-advisory-aug-2026": [
    { topic: "Annual review of the stormwater management plan" },
    { topic: "Public hearing: proposed drainage improvements near Willow Creek" },
    { topic: "Applications for the stormwater utility credit" },
  ],
  "council-regular-jul-2026": [
    { topic: "Annual paving schedule", outcome: "The Director of Public Works presented the streets chosen for paving and how they were ranked. Two residents asked about access to driveways during the work. Approved, 5 to 0." },
    { topic: "Stormwater fee ordinance", outcome: "Staff explained the updated fee, which is based on hard surface, and the credit for rain gardens and detention basins. Approved on second reading, 4 to 1." },
    { topic: "Committee reports", outcome: "The finance and parks committees gave written reports, which were accepted without discussion." },
  ],
  "planning-commission-jun-2026": [
    { topic: "Oakhill subdivision, phase two: preliminary plat", outcome: "The Commission reviewed lot sizes, the second street connection and sidewalks on both sides of every street. Approved, 6 to 1, on condition that the sidewalks are built before the first home is occupied." },
    { topic: "Staff report", outcome: "Staff received four applications this month. None needs a hearing." },
  ],
  "council-regular-jun-2026": [
    { topic: "Oakhill lift station rehabilitation budget", outcome: "The Water and Sewer Division described the age of the pumps and the cost of renting bypass pumps during repairs. Budget approved, 5 to 0." },
    { topic: "Presentation: capital improvement plan", outcome: "Council heard the five-year list of street, water and park projects. No vote was needed. Council asked for a map of the projects for the website." },
  ],
  "parks-board-may-2026": [
    { topic: "Recreation program schedule", outcome: "The Board moved the adult swim class to the evening at the request of residents, then approved the schedule, 5 to 0." },
    { topic: "Eastside Trail extension, phase two: bids", outcome: "Three bids were opened. Staff will check references and bring a recommendation to City Council." },
  ],
  "stormwater-advisory-may-2026": [
    { topic: "Willow Creek drainage improvements: first presentation", outcome: "The project engineer showed where water stands after heavy rain and two ways to widen the channel. Members asked how each would affect the trees along the bank." },
    { topic: "Public hearing date", outcome: "The Committee set a public hearing on the proposal for its next meeting. Approved, 4 to 0." },
  ],
  "budget-workshop-may-2026": [
    { topic: "Proposed budget for the fiscal year", outcome: "The Finance Director walked through expected income and spending for each department." },
    { topic: "Capital priorities: streets, water and parks", outcome: "Council ranked sidewalk ramps, water main replacement and the Eastside Trail as the first three. No votes are taken at a workshop." },
  ],
  "council-regular-apr-2026": [
    { topic: "Eastside Trail extension: pre-bid schedule", outcome: "Approved, 5 to 0. A walk of the route will be held for bidders before bids are due." },
    { topic: "Willow Creek drainage study: update", outcome: "The engineer reported that field measurements are finished. The draft study goes to the Stormwater Advisory Committee first." },
  ],
  "planning-commission-mar-2026": [
    { topic: "Comprehensive plan: annual update", outcome: "Staff listed the goals met this year and the two that are behind. The Commission accepted the update." },
    { topic: "Zoning map amendments along Riverside Drive", outcome: "The Commission recommended three small corrections to the map, 6 to 0. City Council makes the final decision." },
  ],
  "council-regular-feb-2026": [
    { topic: "Oak Avenue sidewalks and ADA ramps: request for bids", outcome: "Staff described 22 corners that need a ramp. Council approved asking for bids, 5 to 0." },
    { topic: "Committee reports", outcome: "The public safety committee reported on winter road closures. Accepted without discussion." },
  ],
  "parks-board-jan-2026": [
    { topic: "Program attendance for the past quarter", outcome: "Attendance was steady. The youth basketball league was full and had a waiting list, so staff will look for a second gym." },
    { topic: "Pavilion reservation calendar", outcome: "Approved, 5 to 0. Reservations open to residents first, then to everyone two weeks later." },
  ],
  "council-regular-dec-2025": [
    { topic: "Fleet vehicle purchase", outcome: "Council awarded the purchase of two dump trucks and a street sweeper to the lowest qualified bidder, 5 to 0." },
    { topic: "Final budget for the fiscal year", outcome: "After a public hearing with three speakers, Council adopted the budget, 4 to 1." },
  ],
  "stormwater-advisory-oct-2025": [
    { topic: "4th Avenue culvert replacement: findings", outcome: "The new culvert carried the last two storms without water reaching the road. Work finished within its budget." },
    { topic: "Drainage priorities for next year", outcome: "Members put Willow Creek first and the Maple Avenue inlets second." },
  ],
  "planning-commission-sep-2025": [
    { topic: "Residential subdivision off Oak Avenue: preliminary plat", outcome: "Approved, 7 to 0, with a condition that the large oak at the entrance is kept." },
    { topic: "Report: gaps in the city sidewalk network", outcome: "Staff mapped every block without a sidewalk. The Commission asked that routes to schools come first." },
  ],
  "council-regular-aug-2025": [
    { topic: "Emergency repair funding after the severe thunderstorm", outcome: "Council approved money for tree removal, signal repairs and overtime, 5 to 0." },
    { topic: "Recycling cart replacement: report", outcome: "Carts have gone out to half of the routes. Residents can keep using the old cart until the new one arrives." },
  ],
  "council-regular-mar-2025": [
    { topic: "Oak Avenue sidewalks and ADA ramps: contract award", outcome: "Council awarded the contract to the lowest qualified bidder, 5 to 0. Work starts after the last frost." },
    { topic: "Committee reports", outcome: "The finance committee reported that income is on track for the year. Accepted without discussion." },
  ],
};
