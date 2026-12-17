/**
 * Security Rule Verification Specification (Dirty Dozen Payloads)
 * Maps the 12 adversarial payloads from security_spec.md to expected Firestore rules assertions.
 */

export interface SecurityTestCase {
  id: string;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOWED';
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    id: 'DD-01',
    name: 'Unauthenticated Notice Create',
    path: 'notices/n1',
    operation: 'create',
    auth: null,
    payload: { titleHi: 'Fake Notice', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    name: 'Unverified Admin Email Spoof',
    path: 'settings/siteConfig',
    operation: 'update',
    auth: { uid: 'spoof-1', email: 'mamtagiri111992@gmail.com', email_verified: false },
    payload: { phone: '0000000000' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    name: 'Non-Admin Verified User Notice Create',
    path: 'notices/n2',
    operation: 'create',
    auth: { uid: 'random-user', email: 'visitor@example.com', email_verified: true },
    payload: { titleHi: 'Unauthorized', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    name: 'Shadow Field Injection on Notice',
    path: 'notices/n3',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { titleHi: 'Test', isOfficialGovt: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    name: 'Client Timestamp Forgery',
    path: 'notices/n4',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { titleHi: 'Backdated', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    name: 'Author UID Spoofing',
    path: 'gallery/g1',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { titleHi: 'Photo', authorUid: 'other-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    name: 'ID Poisoning (>128 chars)',
    path: `notices/${'a'.repeat(140)}`,
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { titleHi: 'Long ID' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    name: 'Resource Exhaustion (Oversized Title)',
    path: 'notices/n5',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { titleHi: 'x'.repeat(500) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    name: 'Unfiltered Draft Scraping on List',
    path: 'notices',
    operation: 'list',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    name: 'Self-Assigned Admin Escalation',
    path: 'admins/attacker-uid',
    operation: 'create',
    auth: { uid: 'attacker-uid', email: 'attacker@example.com', email_verified: true },
    payload: { uid: 'attacker-uid', role: 'admin', label: 'Attacker' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    name: 'Array Type Poisoning on ServiceGuide',
    path: 'serviceGuides/new_card',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { documentsHi: [12345] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    name: 'Immutable Field Tampering on Update',
    path: 'notices/n1',
    operation: 'update',
    auth: { uid: 'admin-1', email: 'mamtagiri111992@gmail.com', email_verified: true },
    payload: { authorUid: 'forged-uid' },
    expected: 'PERMISSION_DENIED',
  },
];
