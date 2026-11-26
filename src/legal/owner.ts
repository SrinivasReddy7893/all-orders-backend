/**
 * Who publishes All Orders. Replace every [bracketed] value before release:
 * while any is left, each legal page is marked as a draft.
 */
export const OWNER = {
  company: "[Company or owner name]",
  email: "[Support email address]",
  address: "[Registered address]",
  grievanceOfficer: "[Grievance officer name]",
  hosting: "[Hosting provider and region]",
  smsProvider: "[SMS provider]",
  backupDays: "[number]",
  courtsCity: "[City]",
  effectiveDate: "[Effective date]",
  version: "1.0",
};

export const isDraft = () => Object.values(OWNER).some((v) => v.startsWith("["));
