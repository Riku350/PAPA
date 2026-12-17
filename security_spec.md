# Security Specification: NANDLAL RATION SEVA

## 1. Data Invariants
1. **Admin-Only Writes**: Public visitors can only read published notices, published gallery photos, active service guides, and the public `settings/siteConfig` document. No anonymous or unverified user can create, update, or delete any document.
2. **Email Verification Gate**: Admin operations require `request.auth != null && request.auth.token.email_verified == true` plus membership in `/admins/{uid}` or the bootstrapped owner email (`mamtagiri111992@gmail.com`).
3. **Draft Isolation**: Unpublished notices (`isPublished == false`), unpublished gallery photos (`isPublished == false`), and inactive service guides (`isActive == false`) are invisible to public `get` and `list` queries (`resource.data.isPublished == true` enforced in rules).
4. **Strict Field Allowlisting**: Every `create` uses `hasAll` + `hasOnly`, and every `update` uses `affectedKeys().hasOnly(...)` paired with the entity validation helper to block shadow fields and type poisoning.
5. **Temporal & Ownership Integrity**: `createdAt` and `updatedAt` must equal `request.time`; `createdAt` and `authorUid` are immutable after creation; `authorUid` must equal `request.auth.uid`.
6. **Zero PII Exposure**: `/admins/{uid}` contains no email, phone, or personal address and is unreadable by public users.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Notice Create**: Unauthenticated user tries `create /notices/n1` -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: Signed-in user with `email_verified: false` tries `update /settings/siteConfig` -> `PERMISSION_DENIED`.
3. **Non-Admin Signed-In Write**: Signed-in verified user not in `/admins` and not owner email tries `create /notices/n2` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Notice**: Admin sends `create /notices/n3` with extra ghost field `isOfficialGovt: true` -> `PERMISSION_DENIED` (`hasOnly` blocks).
5. **Client Timestamp Forgery**: Admin sends `create /notices/n4` with `createdAt: Timestamp(2020-01-01)` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
6. **Author UID Spoofing**: Admin sends `create /gallery/g1` with `authorUid: "someone-else"` -> `PERMISSION_DENIED`.
7. **ID Poisoning Attack**: Admin sends `create /notices/invalid..id/with/spaces` or >128 chars -> `PERMISSION_DENIED` (`isValidId` blocks).
8. **Resource Exhaustion (1MB String)**: Admin sends `titleHi` of 5,000 chars on `/notices/n5` -> `PERMISSION_DENIED` (`size() <= 160` blocks).
9. **Public Draft Scraping Query**: Unauthenticated client executes `list /notices` without `where('isPublished', '==', true)` -> `PERMISSION_DENIED` (`resource.data.isPublished == true` enforced).
10. **Self-Assigned Admin Escalation**: Regular signed-in user tries `create /admins/{theirUid}` with `role: "admin"` -> `PERMISSION_DENIED`.
11. **Array Type Poisoning on ServiceGuide**: Admin sends `documentsHi: [12345]` (number instead of string) -> `PERMISSION_DENIED` (`arr[0] is string` blocks).
12. **Immutable Field Tampering**: Admin tries `update /notices/n1` changing `createdAt` or `authorUid` -> `PERMISSION_DENIED`.
