export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  privacyAccepted: boolean;
  honeyPot?: string;
}

export interface ContactResponse {
  status: 'success';
  referenceId: string;
}
