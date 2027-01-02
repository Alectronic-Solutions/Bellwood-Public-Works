import type { PdfField } from "../lib/pdf/pdf";

/** One numbered part of a printed form: a heading, a line of explanation when it needs one, and the boxes. */
export interface FormPart {
  heading: string;
  note?: string;
  rows: PdfField[][];
}

const area = (label: string): PdfField[] => [{ label, type: "area" }];
const pick = (label: string, ...options: string[]): PdfField[] => [{ label, type: "choice", options }];
const tick = (label: string, ...options: string[]): PdfField[] => [{ label, type: "choice", options, multiple: true }];
const line = (...labels: string[]): PdfField[] => labels.map((label) => ({ label }));

const person = (heading = "Your information", first = "Full name"): FormPart => ({
  heading,
  rows: [line(first), line("Mailing address"), line("Phone", "Email")],
});
const property = (...more: PdfField[][]): FormPart => ({
  heading: "Property",
  rows: [line("Street address of the property"), line("Nearest cross street", "Parcel number, if you know it"), ...more],
});
const contractor: FormPart = {
  heading: "Contractor",
  note: "Leave this part blank if you are doing the work yourself.",
  rows: [line("Company name", "City registration number"), line("Contact person", "Phone")],
};
const sign = (note: string): FormPart => ({
  heading: "Signature",
  note,
  rows: [line("Signature (type or sign your name)", "Date")],
});
const TRUE = "I have read this form and what I wrote on it is correct.";

/** What each printed form asks for, by the id of the form in content/forms. */
export const formFields: Record<string, FormPart[]> = {
  "residential-building-permit": [
    person("Property owner"),
    property(pick("Type of work", "Addition", "Accessory structure", "Interior renovation", "Other")),
    { heading: "The work", rows: [area("Describe the work, including any walls or beams being moved"), line("Size in square feet", "Estimated cost in dollars"), tick("Plans attached", "Site plan", "Floor plan", "Structural drawings")] },
    contractor,
    sign("Work may not start until the permit is issued and posted where it can be seen from the street."),
  ],
  "commercial-building-permit": [
    person("Applicant", "Full name and company"),
    property(line("Current use of the building", "Proposed use")),
    { heading: "The work", rows: [pick("Type of project", "New construction", "Tenant build-out", "Major renovation"), area("Describe the work"), line("Floor area in square feet", "Estimated cost in dollars"), tick("Plans attached", "Site", "Structural", "Mechanical", "Accessibility route")] },
    contractor,
    sign("Work may not start until the permit is issued and posted at the site."),
  ],
  "right-of-way-permit": [
    person("Applicant", "Full name and company"),
    { heading: "Where and when", rows: [line("Street", "Between which cross streets"), line("First day of work", "Last day of work"), pick("Will a lane be closed?", "No", "One lane", "Whole street")] },
    { heading: "The work", rows: [area("Describe the excavation or utility work"), line("Length in feet", "Depth in feet"), tick("Attached", "Traffic control plan", "Utility locate ticket", "Certificate of insurance")] },
    sign("I will restore the street or sidewalk to city standards when the work is done."),
  ],
  "driveway-apron-permit": [
    person("Property owner"),
    property(pick("Is this a new driveway or a replacement?", "New", "Replacement")),
    { heading: "The driveway", rows: [line("Width at the curb in feet", "Material"), area("Anything in the way, such as a hydrant, pole or street tree")] },
    contractor,
    sign("An inspector must see the forms before concrete is poured."),
  ],
  "encroachment-permit": [
    person("Applicant", "Full name and company"),
    { heading: "The encroachment", rows: [line("Street address nearest the encroachment"), pick("What will be in the right-of-way?", "Fence", "Awning", "Outdoor seating", "Retaining wall", "Other"), area("Describe it, with its size and how far it reaches past the property line"), pick("How long will it stay?", "Under 30 days", "Up to one year", "Permanent")] },
    sign("At least 4 feet of clear sidewalk must stay open at all times."),
  ],
  "sign-permit-application": [
    person("Business owner", "Full name and business name"),
    property(pick("Who owns the building?", "I do", "A landlord, whose letter is attached")),
    { heading: "The sign", rows: [pick("Type of sign", "Wall", "Window", "Projecting", "Free standing"), line("Width in feet", "Height in feet", "Height above the sidewalk"), pick("Will it be lit?", "No", "From inside", "From outside"), area("Words and pictures on the sign")] },
    sign(TRUE),
  ],
  "demolition-permit": [
    person("Property owner"),
    property(line("Year built, if you know it", "Floor area in square feet")),
    { heading: "Before the work", rows: [tick("Confirmed shut off", "Water", "Sewer", "Gas", "Electricity"), pick("Has an asbestos survey been done?", "Yes, attached", "Not yet"), line("First day of work", "Where the debris will go")] },
    contractor,
    sign("Demolition may not start until every utility has confirmed its shutoff in writing."),
  ],
  "variance-application": [
    person("Applicant"),
    property(line("Zoning district", "Code section you are asking to vary")),
    { heading: "Your request", rows: [area("What you want to do that the code does not allow"), area("What is different about this lot that makes the rule a hardship"), area("How you would protect the neighbors")] },
    sign("A public hearing is held on every variance. Neighbors within 300 feet are notified by mail."),
  ],
  "rezoning-application": [
    person("Applicant"),
    property(line("Current zoning district", "Requested zoning district"), line("Lot size in acres")),
    { heading: "Your request", rows: [area("What you plan to do with the property"), area("How the change fits the comprehensive plan"), tick("Attached", "Survey", "Concept plan", "Letter from the owner")] },
    sign("The Planning Commission hears the request first, then the City Council votes on it."),
  ],
  "pavilion-reservation": [
    person(),
    { heading: "Your event", rows: [line("Park and pavilion", "Second choice"), line("Date", "Start time", "End time"), line("Kind of event", "Number of guests"), tick("You will need", "Electricity", "Grill", "Extra trash carts", "Accessible parking")] },
    sign("I will leave the pavilion clean and take decorations down by closing time."),
  ],
  "special-event-application": [
    person("Organizer", "Full name and organization"),
    { heading: "The event", rows: [line("Name of the event"), line("Date", "Set up starts", "Clean up ends"), line("Place or route", "Expected attendance"), tick("The event includes", "Street closure", "Food sales", "Amplified sound", "Tents")] },
    { heading: "Access and safety", rows: [area("How people who use wheelchairs will reach every part of the event"), area("Your plan for first aid, trash and restrooms")] },
    sign("A certificate of insurance is due 30 days before the event."),
  ],
  "recreation-program-registration": [
    person("Participant"),
    { heading: "Program", rows: [line("Program name", "Session"), line("Age on the first day", "Shirt size, for youth sports"), area("Any accommodation that would help you take part")] },
    { heading: "Parent or guardian", note: "Only needed when the participant is under 18.", rows: [line("Full name", "Phone during the program"), line("Another person to call", "Their phone")] },
    sign(TRUE),
  ],
  "employment-application": [
    person("Applicant"),
    { heading: "The job", rows: [line("Position", "Date you could start"), pick("Kind of work", "Full time", "Part time", "Seasonal"), tick("Licenses you hold", "Driver", "Commercial driver", "Water operator")] },
    { heading: "Most recent job", rows: [line("Employer", "Your title"), line("From", "To"), area("What you did")] },
    { heading: "Accommodation", rows: [area("Anything you need for an interview, such as an interpreter or step-free access")] },
    sign("Do not put your Social Security number, age or medical history on this form."),
  ],
  "service-request-form": [
    person(),
    { heading: "The problem", rows: [line("Street address or nearest corner"), pick("What is it about?", "Street", "Sidewalk", "Water", "Trash", "Park", "Other"), area("What you saw and when you saw it")] },
    { heading: "Follow up", rows: [pick("How should we answer you?", "Phone", "Email", "Mail", "No answer needed")] },
  ],
  "sewer-backup-report": [
    person(),
    { heading: "What happened", note: "If sewage is still coming in, call (555) 555-0100 first. After hours call (555) 555-0191.", rows: [line("Address of the backup"), line("Date it started", "Time it started"), pick("Where did it come up?", "Floor drain", "Toilet", "Tub or shower", "Outside"), area("What was damaged")] },
    { heading: "Plumber", rows: [pick("Has a plumber looked at it?", "No", "Yes, the report is attached"), line("Plumber or company", "Phone")] },
    sign("Filing this report does not decide who pays for the damage."),
  ],
  "water-quality-complaint": [
    person(),
    { heading: "Your water", rows: [line("Address with the problem"), tick("What do you notice?", "Cloudy", "Brown or yellow", "Odd smell", "Odd taste", "Low pressure"), pick("Where?", "Every tap", "One tap", "Hot water only"), line("Date it started", "Time of day it is worst"), area("Anything else, such as plumbing work in the house")] },
    { heading: "Testing", rows: [pick("May we come and take a sample?", "Yes", "Call me first", "No")] },
  ],
  "streetlight-outage-report": [
    person(),
    { heading: "The light", rows: [line("Nearest address or corner", "Number on the pole, if there is one"), pick("What is wrong?", "Out", "Flickering", "On all day", "Pole damaged"), area("Anything that would help the crew find it")] },
  ],
  "illegal-dumping-report": [
    { heading: "Where and when", rows: [line("Nearest address or corner"), line("Date you saw it", "Time you saw it")] },
    { heading: "What was dumped", rows: [tick("What is it?", "Household trash", "Furniture", "Tires", "Construction debris", "Chemicals"), area("Describe it. Do not touch or move anything."), area("Anything you saw of the vehicle or people. Do not follow them.")] },
    { heading: "Your information", note: "You may leave this part blank.", rows: [line("Full name"), line("Phone", "Email")] },
  ],
  "tree-hazard-report": [
    person(),
    { heading: "The tree", note: "If a tree is touching a wire, stay away from it and call 911.", rows: [line("Nearest address or corner"), pick("Where does it stand?", "Street side", "Park", "Private yard", "Not sure"), tick("What do you see?", "Leaning", "Dead limbs", "Split trunk", "Roots lifting the walk"), area("Anything else")] },
  ],
  "public-records-request": [
    person("Requester"),
    { heading: "Records", rows: [area("Describe the records. Names, dates and addresses help us find them."), line("From date", "To date"), pick("How do you want them?", "Email", "Paper copies", "See them in person"), pick("Do you need an accessible format?", "No", "Large print", "Tagged PDF", "Audio")] },
    { heading: "Cost", rows: [line("Tell me before charging more than (dollars)")] },
  ],
  "records-request-fee-waiver": [
    person("Requester"),
    { heading: "Your request", rows: [line("Date of your records request", "Request number, if you have one"), pick("Why are you asking for a waiver?", "Low income", "News reporting", "Research", "Nonprofit"), area("How the public would benefit from these records")] },
    sign(TRUE),
  ],
  "meeting-minutes-archive-request": [
    person("Requester"),
    { heading: "Minutes", rows: [pick("Which body?", "City Council", "Planning", "Parks and Recreation", "Stormwater"), line("From year", "To year"), area("Topic, street name or project you are looking for"), pick("How do you want them?", "Email", "Paper copies", "See them in person")] },
  ],
  "gis-data-request": [
    person("Requester", "Full name and organization"),
    { heading: "Map data", rows: [tick("Layers", "Streets", "Water mains", "Sewer", "Storm drains", "Parcels"), line("Area of the city"), pick("Format", "Shapefile", "GeoJSON", "Printed map"), area("What the data will be used for")] },
    sign("Map data shows approximate locations. I will call for a utility locate before digging."),
  ],
  "water-service-application": [
    person("Account holder"),
    property(pick("Do you own or rent?", "Own", "Rent"), line("Date service should start", "Number of people living there")),
    { heading: "Bills", rows: [pick("How do you want your bill?", "Mail", "Email"), line("Billing address, if it is different")] },
    sign("I agree to pay for water used at this address until I ask for a final read."),
  ],
  "water-service-transfer": [
    person("Account holder"),
    { heading: "Moving from", rows: [line("Current service address", "Account number"), line("Last day at this address")] },
    { heading: "Moving to", rows: [line("New service address"), line("First day at this address"), pick("Do you own or rent?", "Own", "Rent")] },
    sign("Any balance on the old account moves to the new one."),
  ],
  "final-read-request": [
    person("Account holder"),
    { heading: "Final read", rows: [line("Service address", "Account number"), line("Date for the final read"), pick("Is the meter easy to reach?", "Yes", "Behind a gate", "There is a dog")] },
    { heading: "Last bill", rows: [line("Address for the last bill")] },
    sign(TRUE),
  ],
  "stormwater-credit-application": [
    person("Property owner"),
    property(line("Utility account number", "Hard surface in square feet")),
    { heading: "What you built", rows: [tick("Features", "Rain garden", "Permeable paving", "Detention basin", "Rain barrels"), line("Date finished", "Area drained in square feet"), area("How you look after it through the year")] },
    sign("The city may inspect the feature once a year while the credit is in place."),
  ],
  "utility-billing-payment-plan": [
    person("Account holder"),
    { heading: "Your account", rows: [line("Service address", "Account number"), line("Amount past due in dollars")] },
    { heading: "Your plan", rows: [pick("Months to catch up", "3", "6", "9", "12"), line("Day of the month you can pay"), area("Anything you want us to know")] },
    sign("Water stays on while the plan is being kept. If you cannot make a payment, call before the due date."),
  ],
  "backflow-prevention-test-report": [
    person("Certified tester", "Full name and company"),
    { heading: "The device", rows: [line("Address of the device"), line("Maker", "Model", "Serial number"), pick("Type", "Reduced pressure", "Double check", "Vacuum breaker")] },
    { heading: "Test", rows: [line("Date", "Gauge serial number"), line("Check valve 1 reading", "Check valve 2 reading", "Relief valve reading"), pick("Result", "Passed", "Failed", "Repaired, then passed"), area("Repairs made")] },
    sign("I tested this device myself and my certification is current."),
  ],
  "contractor-registration": [
    person("Company", "Company name"),
    { heading: "Business", rows: [line("Owner or officer", "State license number"), line("Trade", "Number of employees"), tick("Attached", "Certificate of insurance", "Copy of license", "Surety bond")] },
    { heading: "Person in charge at job sites", rows: [line("Full name", "Mobile phone")] },
    sign("I will tell the city within 10 days if our license or insurance changes."),
  ],
  "certificate-of-insurance-form": [
    person("Company", "Company name"),
    { heading: "Coverage", rows: [line("Insurance company", "Policy number"), line("Starts on", "Ends on"), tick("Coverage attached", "General liability", "Auto", "Workers compensation"), line("City project or permit this is for")] },
    { heading: "Agent", rows: [line("Full name", "Phone")] },
    sign("The City of Bellwood must be listed as an additional insured."),
  ],
  "prevailing-wage-certification": [
    person("Company", "Company name"),
    { heading: "Project", rows: [line("Project name", "Contract number"), line("Payroll week ending", "Number of workers")] },
    { heading: "Payroll", rows: [pick("Were all workers paid the prevailing wage?", "Yes", "No, explained below"), area("Explanation"), tick("Attached", "Certified payroll", "Apprentice records")] },
    sign("I certify that the attached payroll is complete and correct. Do not send Social Security numbers."),
  ],
  "bid-bond-form": [
    person("Bidder", "Company name"),
    { heading: "Bid", rows: [line("Project name", "Bid number"), line("Bid opening date", "Bond amount in dollars")] },
    { heading: "Surety", rows: [line("Surety company", "Bond number"), line("Attorney in fact", "Phone"), pick("Is the power of attorney attached?", "Yes", "No")] },
    sign("The bond stays in force for 60 days after the bid opening."),
  ],
};
