export class ConstantsLib {
  static readonly FULL_NAME = 'HOF TEST';
  static readonly PARTY_ONE_NAME = 'PartyOne Name1';
  static readonly PARTY_TWO_NAME = 'PartyTwo Name2';
  static readonly ENQUIRY_DETAILS = 'Missed delivery date';
  static readonly COMPLAINT_DETAILS = 'Received Item is damaged';
  static readonly CONTACT_EMAIL_ADDRESS = requiredEnv('SAS_HOF_EMAIL');
  static readonly ONLINE_ORDER_NO = 'COL123456/2018';
  static readonly TELEPHONE_ORDER_NO = '12345-2';
  static readonly ADDRESS = '49, Sydenham road, Croydon, Surrey, CR0 2EU';
  static readonly ADDRESS_LINE_1 = '49 Sydenham road';
  static readonly ADDRESS_LINE_2 = 'Croydon';
  static readonly TOWN_OR_CITY = 'Surrey';
  static readonly COUNTY = 'Surrey';
  static readonly POSTCODE = 'CR0 2EU';
  static readonly COUNTRY_UK = 'United Kingdom';
}

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not configured`);
  }
  return value;
}