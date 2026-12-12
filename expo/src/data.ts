// The sample people and cards the prototype can show. Every name and record here is made up.
import { C } from './theme';

export type CardId = 'passport' | 'license' | 'family' | 'veteran' | 'employee' | 'cac';

export type CardDef = {
  title: string;
  issuer: string;
  bg: string;
  titleColor: string;
  issuerColor: string;
  /** Screen that opens when the card is tapped or carried out of the pocket. Cards without one can only be moved. */
  href?: '/family' | '/veteran' | '/employee' | '/cac';
  /** The face of the card, seen when it is out of the pocket: who holds it and a row of details. */
  face: { label: string; fields: [string, string][]; labelColor: string; ink?: boolean };
};

export const CARDS: Record<CardId, CardDef> = {
  passport: {
    title: 'U.S. Passport',
    issuer: 'Department of State',
    bg: C.navy,
    titleColor: '#EBD9A7',
    issuerColor: '#B9C4DA',
    face: { label: 'Held by', fields: [['Issued by', 'State'], ['Type', 'Book'], ['Valid thru', '03 / 2033']], labelColor: '#B9C4DA' },
  },
  license: {
    title: 'Driver’s license',
    issuer: 'State DMV',
    bg: C.silver,
    titleColor: C.ink,
    issuerColor: '#4A5568',
    face: { label: 'Held by', fields: [['Issued by', 'State DMV'], ['Class', 'D'], ['Valid thru', '06 / 2030']], labelColor: '#4A5568', ink: true },
  },
  family: {
    title: 'Family',
    issuer: '2 children',
    bg: C.cardRed,
    titleColor: '#FFFFFF',
    issuerColor: '#F3D4D7',
    href: '/family',
    face: { label: 'Parent', fields: [['Children', '2'], ['Records from', 'SSA'], ['Checked', 'Dec 2026']], labelColor: '#F3D4D7' },
  },
  veteran: {
    title: 'Veteran',
    issuer: 'Department of Veterans Affairs',
    bg: C.cardGreen,
    titleColor: '#FFFFFF',
    issuerColor: '#D5E6DA',
    href: '/veteran',
    face: { label: 'Held by', fields: [['Verified by', 'VA'], ['Checked', 'Dec 2026'], ['Shown as', 'Yes or no']], labelColor: '#D5E6DA' },
  },
  employee: {
    title: 'Federal employee',
    issuer: 'Internal Revenue Service',
    bg: C.cardTeal,
    titleColor: '#FFFFFF',
    issuerColor: '#CFE3E6',
    href: '/employee',
    face: { label: 'Held by', fields: [['Agency', 'IRS'], ['Verified by', 'Treasury'], ['Valid thru', '09 / 2029']], labelColor: '#CFE3E6' },
  },
  cac: {
    title: 'Common Access Card',
    issuer: 'Department of Defense',
    bg: C.cardKhaki,
    titleColor: '#FFFFFF',
    issuerColor: '#EADFC8',
    href: '/cac',
    face: { label: 'Held by', fields: [['Branch', 'Army'], ['Verified by', 'DoD'], ['Valid thru', '08 / 2028']], labelColor: '#EADFC8' },
  },
};

export type LogIcon = 'calc' | 'heart' | 'health' | 'bank' | 'building' | 'person' | 'plane';

export type LogEntry = {
  id: string;
  icon: LogIcon;
  title: string;
  what: string;
  meta: string;
  status: 'Active' | 'Shared' | 'Declined' | 'Expired' | 'Ended';
  active: boolean;
};

export type PersonaId = 'jordan' | 'casey';

export type Persona = {
  id: PersonaId;
  name: string;
  first: string;
  initials: string;
  /** One line that says who this sample person is. */
  about: string;
  /** Cards tucked in the pocket, back to front. */
  cards: CardId[];
  summary: string;
  /**
   * The facts behind the Verified person card. An ID goes out of date: people move and change their names.
   * The wallet keeps what the ID says apart from what is true now, so nobody has to retype an old address to pass a check.
   */
  identity: {
    /** A name still printed on an ID after a legal name change. */
    oldName?: { name: string; where: string };
    idAddress: string;
    currentAddress: string;
  };
  delegation: {
    /** Where a delegate would act for this person. An example, not a claim about that agency. */
    agency: string;
    can: string[];
    people: { name: string; relation: string; sub: string; icon: 'spouse' | 'heart' | 'person' }[];
    actFor: { title: string; sub: string; href?: '/family' }[];
  };
  log: LogEntry[];
};

export const PERSONAS: Record<PersonaId, Persona> = {
  jordan: {
    id: 'jordan',
    name: 'Jordan Rivera',
    first: 'Jordan',
    initials: 'JR',
    about: 'Parent, veteran, IRS employee',
    cards: ['passport', 'license', 'family', 'veteran', 'employee'],
    summary: '9 cards · 4 held for your children',
    identity: { idAddress: '12 Sample St, Columbus', currentAddress: '34 Example Ave, Brooklyn' },
    delegation: {
      agency: 'VA',
      can: ['Appointments and messages', 'Prescription refills', 'Claims and benefits', 'Health records'],
      people: [
        { name: 'Alex Rivera', relation: 'Spouse', sub: 'Spouse · on your tax return', icon: 'spouse' },
        { name: 'Morgan Lee', relation: 'Caregiver', sub: 'Caregiver · verified person', icon: 'heart' },
      ],
      actFor: [
        { title: 'Sam and Mia Rivera', sub: 'Your children · through Family', href: '/family' },
        { title: 'Elena Rivera', sub: 'Your mother · Medicare.gov' },
      ],
    },
    log: [
      { id: 'tax', icon: 'calc', title: 'Tax preparer app', what: 'AGI, IP PIN, dependents', meta: 'IRS · ends Apr 15, 2027', status: 'Active', active: true },
      { id: 'medicare', icon: 'heart', title: 'Medicare.gov', what: 'Caregiver link to a parent', meta: 'SSA · renews Nov 18, 2027', status: 'Active', active: true },
      { id: 'health', icon: 'health', title: 'HealthCare.gov', what: 'Household income and size', meta: 'IRS · one-time, Dec 2', status: 'Shared', active: false },
      { id: 'lender', icon: 'bank', title: 'Mortgage lender', what: 'Three years of returns', meta: 'IRS · Nov 24', status: 'Declined', active: false },
      { id: 'state', icon: 'building', title: 'State tax agency', what: 'Verified person, address', meta: 'GSA · ended Oct 9', status: 'Expired', active: false },
    ],
  },
  casey: {
    id: 'casey',
    name: 'Casey Morgan',
    first: 'Casey',
    initials: 'CM',
    about: 'Army sergeant who flies with a CAC',
    cards: ['passport', 'license', 'cac'],
    summary: '4 cards · last checked today',
    identity: {
      oldName: { name: 'Casey Whitfield', where: 'On your license · changed in 2024' },
      idAddress: '56 Sample Rd, Killeen',
      currentAddress: '78 Example Ct, Fayetteville',
    },
    delegation: {
      agency: 'TRICARE',
      can: ['Appointments and referrals', 'Prescription refills', 'Claims', 'Enrollment changes'],
      people: [
        { name: 'Riley Morgan', relation: 'Spouse', sub: 'Spouse · on your tax return', icon: 'spouse' },
        { name: 'Pat Morgan', relation: 'Parent', sub: 'Parent · verified person', icon: 'person' },
      ],
      actFor: [],
    },
    log: [
      { id: 'dts', icon: 'plane', title: 'Defense Travel System', what: 'Known Traveler Number', meta: 'DoD · saved to your profile', status: 'Active', active: true },
      { id: 'dmv', icon: 'building', title: 'State DMV', what: 'Verified person, address', meta: 'GSA · one-time, Nov 3', status: 'Shared', active: false },
      { id: 'lease', icon: 'bank', title: 'Apartment application', what: 'Proof of service, income', meta: 'DoD · Oct 12', status: 'Declined', active: false },
    ],
  },
};

/** Colours of the card edges that peek above the pocket on inner screens. */
export function stackColors(order: CardId[]) {
  return [...order.map((c) => CARDS[c].bg), C.cardWhite];
}
