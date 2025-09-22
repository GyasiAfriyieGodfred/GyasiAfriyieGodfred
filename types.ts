export enum Relation {
  Wife = 'Wife',
  Husband = 'Husband',
  Sister = 'Sister',
  Brother = 'Brother',
  Friend = 'Friend',
  Mother = 'Mother',
  Father = 'Father',
  Cousin = 'Cousin',
  Colleague = 'Colleague',
  Other = 'Other',
}

export enum ContactMethod {
  SMS = 'SMS',
  Email = 'Email',
  WhatsApp = 'WhatsApp',
}

export interface Birthday {
  id: string;
  name: string;
  dob: string; // ISO string 'YYYY-MM-DD'
  relation: Relation;
  message: string;
  contactMethod: ContactMethod;
  contactInfo: string; // Phone number or email
}