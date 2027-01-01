export interface Service {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  icon: string;
  whoItAppliesTo: string;
  howToApply: string;
  relatedFormIds: string[];
  photo: string;
  photoAlt: string;
  contactPhone?: string;
  contactEmail?: string;
  es: {
    photoAlt: string;
    name: string;
    category: string;
    summary: string;
    description: string;
    whoItAppliesTo: string;
    howToApply: string;
  };
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  date: string;
  department: string;
  urgent: boolean;
  active: boolean;
  /** Tied to the calendar (a seasonal program, a winter storm), so it shifts by whole
   *  years rather than whole weeks. Body dates use {seasonal:YYYY-MM-DD} tokens. */
  seasonal?: boolean;
  /** Last day the notice stays active, after which it is shown as archived. */
  activeUntil?: string;
  es: {
    title: string;
    body: string;
    department: string;
  };
}

export interface Meeting {
  id: string;
  title: string;
  body: string;
  date: string;
  time: string;
  location: string;
  agendaUrl?: string;
  minutesUrl?: string;
  /** Which public body holds the meeting; filled in from the title in content/meetings. */
  bodyId?: string;
  es: {
    title: string;
    body: string;
    location: string;
  };
}

/** One thing you can point to in the street picture on the home page. */
export interface Problem {
  id: string;
  label: string;
  heading: string;
  who: string;
  body: string;
  formId?: string;
  /** Set when calling is the right first step. Shown before the division's own number. */
  urgentPhone?: string;
  serviceSlug: string;
  /** On wide screens the label hangs below its spot, to stay clear of a neighbor. */
  labelBelow?: boolean;
  /** Position in the wide and the phone picture, in percent. */
  wide: { x: number; y: number };
  phone: { x: number; y: number };
  /** How the wide picture is scaled and then shifted, in percent of itself, to show the spot up close. */
  camera: { zoom: number; x: number; y: number };
  es: {
    label: string;
    heading: string;
    who: string;
    body: string;
  };
}

export interface FormDoc {
  id: string;
  title: string;
  description: string;
  category: string;
  fileUrl: string;
  fileType: "PDF" | "DOC";
  fileSizeLabel: string;
  lastUpdated: string;
  featured?: boolean;
  es: {
    title: string;
    description: string;
    category: string;
  };
}

export interface Department {
  name: string;
  phone: string;
  email: string;
  hours: string;
  /** Decorative photo of the work this division does. */
  photo: string;
  es: {
    name: string;
    hours: string;
  };
}

export interface StaffMember {
  id: string;
  name: string;
  title: string;
  department: string;
  extension: string;
  email: string;
  es: {
    title: string;
    department: string;
  };
}

export interface Project {
  id: string;
  name: string;
  status: "Planning" | "Design" | "In Construction" | "Completed";
  division: string;
  budget: string;
  /** Uses {month:YYYY-MM-DD} tokens so the phases move with the rest of the dataset. */
  timeline: string;
  description: string;
  es: {
    name: string;
    status: string;
    division: string;
    timeline: string;
    description: string;
  };
}

export interface UIStrings {
  sampleBar: {
    label: string;
    long: string;
    short: string;
    text: string;
    textShort: string;
    more: string;
    close: string;
  };
  nav: {
    home: string;
    services: string;
    notices: string;
    meetings: string;
    forms: string;
    contact: string;
  };
  header: {
    searchPlaceholder: string;
    searchLabel: string;
    languageToggleToEs: string;
    languageToggleToEn: string;
    skipLink: string;
    mobileNavOpen: string;
    mobileNavClose: string;
    agencyName: string;
    agencyParent: string;
    homeLink: string;
    seatUnder: string;
    seatOver: string;
    seatReset: string;
    textSizeGroupLabel: string;
    textSizeNormal: string;
    textSizeLarge: string;
    textSizeLargest: string;
    contactLink: string;
    quickActionsHeading: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    navDropdownOpen: string;
    navDropdownClose: string;
    searchButton: string;
    menuButton: string;
  };
  footer: {
    contactHeading: string;
    officeHoursHeading: string;
    officeHours: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
    tty: string;
    phone2: string;
    email: string;
    accessibilityStatement: string;
    nonDiscrimination: string;
    publicRecords: string;
    privacyPolicy: string;
    siteMap: string;
    departmentsHeading: string;
    servicesHeading: string;
    resourcesHeading: string;
    connectHeading: string;
    copyright: string;
    designedBy: string;
    backToTop: string;
    navLabel: string;
    languageAssistance: string;
  };
  alert: {
    urgentLabel: string;
    archivedLabel: string;
  };
  home: {
    heading: string;
    intro: string;
    servicesCta: string;
    noticesCta: string;
    meetingsCta: string;
    formsCta: string;
    alertsHeading: string;
    noAlertsMessage: string;
    quickLinksHeading: string;
    upcomingMeetingsHeading: string;
    viewAllMeetings: string;
    recentNoticesHeading: string;
    viewAllNotices: string;
    departmentsCta: string;
    contactCta: string;
    servicesShowcaseHeading: string;
    viewAllServices: string;
    projectsHeading: string;
    projectsIntro: string;
    projectStatusLabel: string;
    projectBudgetLabel: string;
    pauseMotion: string;
    playMotion: string;
    todayLabel: string;
    projectTimelineLabel: string;
    popularFormsHeading: string;
    viewAllForms: string;
    viewAllStaff: string;
    contactCtaHeading: string;
    contactCtaIntro: string;
    reportIssueCta: string;
    streetHeading: string;
    streetIntro: string;
    streetPictureAlt: string;
    streetListLabel: string;
    streetOther: string;
    streetBack: string;
    streetHandledBy: string;
    streetCallNow: string;
    streetCallOffice: string;
    streetMore: string;
    reportHeading: string;
    reportBody: string;
    emergencyNote: string;
    callLabel: string;
    contactSectionHeading: string;
    agendaPosted: string;
    agendaPending: string;
    addressLabel: string;
    viewAllProjects: string;
  };
  pages: {
    servicesHeading: string;
    servicesIntro: string;
    noticesHeading: string;
    noticesIntro: string;
    meetingsHeading: string;
    meetingsIntro: string;
    formsHeading: string;
    formsIntro: string;
    contactHeading: string;
    contactIntro: string;
    contactDirectoryHeading: string;
    contactDirectoryCaption: string;
    contactDirectoryDepartmentColumn: string;
    contactDirectoryPhoneColumn: string;
    contactDirectoryEmailColumn: string;
    staffDirectoryHeading: string;
    staffDirectoryIntro: string;
  };
  serviceDetail: {
    appliesToHeading: string;
    howToApplyHeading: string;
    relatedFormsHeading: string;
    contactHeading: string;
    backLink: string;
  };
  noticeDetail: {
    postedLabel: string;
    departmentLabel: string;
    backLink: string;
  };
  services: {
    categoryFilterLabel: string;
    allCategoriesLabel: string;
    resultsCount: string;
    /** Heading over other services at the end of a service page. */
    moreHeading: string;
  };
  notices: {
    yearFilterLabel: string;
    allYearsLabel: string;
    resultsCount: string;
    emptyState: string;
  };
  meetings: {
    agendaLabel: string;
    minutesLabel: string;
    upcomingHeading: string;
    pastHeading: string;
    noUpcoming: string;
    noPast: string;
    atTime: string;
    forLabel: string;
    pdfFormat: string;
    bodyFilterLabel: string;
    allBodiesLabel: string;
    showAllPast: string;
    showFewerPast: string;
    resultsCount: string;
  };
  forms: {
    searchLabel: string;
    searchPlaceholder: string;
    categoryFilterLabel: string;
    allCategoriesLabel: string;
    resultsCount: string;
    emptyState: string;
    lastUpdatedLabel: string;
    fileSizeLabel: string;
  };
  contactForm: {
    heading: string;
    legendYourInfo: string;
    legendYourMessage: string;
    nameLabel: string;
    nameRequiredError: string;
    emailLabel: string;
    emailRequiredError: string;
    emailFormatError: string;
    phoneLabel: string;
    phoneOptional: string;
    departmentLabel: string;
    departmentOptional: string;
    departmentPlaceholder: string;
    messageLabel: string;
    messageRequiredError: string;
    errorSummaryHeading: string;
    submitLabel: string;
    successMessage: string;
    demoNote: string;
    requiredMarker: string;
  };
  accessibility: {
    heading: string;
    intro: string;
    standardsHeading: string;
    standardsBody: string;
    testingHeading: string;
    testingBody: string;
    testingAutomated: string;
    testingManual: string;
    featuresHeading: string;
    features: string[];
    limitationsHeading: string;
    limitationsBody: string;
    limitations: string[];
    formatsHeading: string;
    formatsBody: string;
    feedbackHeading: string;
    feedbackBody: string;
    contactLinkLabel: string;
  };
  privacy: {
    heading: string;
    intro: string;
    demoNote: string;
    collectHeading: string;
    collectBody: string;
    cookiesHeading: string;
    cookiesBody: string;
    chatHeading: string;
    chatBody: string;
    thirdPartyHeading: string;
    thirdPartyBody: string;
    retentionHeading: string;
    retentionBody: string;
    rightsHeading: string;
    rightsBody: string;
    changesHeading: string;
    changesBody: string;
    contactHeading: string;
    contactBody: string;
    contactLinkLabel: string;
  };
  siteMap: {
    heading: string;
    intro: string;
    allPagesHeading: string;
  };
  projects: {
    heading: string;
    intro: string;
    statusFilterLabel: string;
    allStatuses: string;
    budgetLabel: string;
    timelineLabel: string;
    divisionLabel: string;
    caption: string;
    empty: string;
    countLabel: string;
  };
  departments: {
    heading: string;
    intro: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    servicesHeading: string;
    staffHeading: string;
    noServices: string;
    noStaff: string;
  };
  tables: {
    service: string;
    category: string;
    summary: string;
    notice: string;
    posted: string;
    status: string;
    meeting: string;
    dateAndLocation: string;
    date: string;
    documents: string;
    form: string;
    name: string;
    title: string;
    department: string;
    email: string;
    project: string;
    division: string;
  };
  publicRecords: {
    heading: string;
    intro: string;
    whoHeading: string;
    whoBody: string;
    howHeading: string;
    howBodyBefore: string;
    howFormsLinkLabel: string;
    howBodyAfter: string;
    exemptHeading: string;
    exemptBody: string;
    feesHeading: string;
    feesBody: string;
    responseHeading: string;
    responseBody: string;
    appealsHeading: string;
    appealsBody: string;
    contactHeading: string;
    contactBody: string;
  };
  search: {
    heading: string;
    intro: string;
    inputLabel: string;
    submitLabel: string;
    resultsOne: string;
    resultsMany: string;
    noResults: string;
    noResultsHint: string;
    emptyQuery: string;
    typeService: string;
    typeNotice: string;
    typeMeeting: string;
    typeForm: string;
    typeProject: string;
    typeDepartment: string;
    typePage: string;
  };
  notFound: {
    heading: string;
    intro: string;
    causesHeading: string;
    causeMistyped: string;
    causeMoved: string;
    causeOutdated: string;
    nextStepsHeading: string;
  };
  breadcrumbs: {
    homeLabel: string;
    navLabel: string;
  };
  sectionNav: {
    heading: string;
    toggleLabel: string;
  };
  lastUpdated: {
    label: string;
  };
  pageHelpful: {
    question: string;
    yes: string;
    no: string;
    thanksYes: string;
    thanksNo: string;
  };
  sidebar: {
    contactHeading: string;
    callLabel: string;
    emailLabel: string;
    hoursLabel: string;
    relatedDocumentsHeading: string;
    relatedLinksHeading: string;
  };
}
