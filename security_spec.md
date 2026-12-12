# Security Specification — Portfolio Visitor Analytics

## 1. Data Invariants
- `visitorSessions/{sessionId}` records anonymous browsing telemetry on the public portfolio.
- **Zero Public Read**: Public visitors and unauthenticated callers can NEVER `get` or `list` `visitorSessions` or `admins`. Only verified portfolio owners (`lumintzbelajar@gmail.com`, `raden.lumintu@gmail.com`) can read or delete logs.
- **Session Update Ownership**: Unauthenticated public visitors can update ONLY their own active session document by matching the random `sessionKey` established at creation, and ONLY mutable telemetry fields (`lastActiveAt`, `durationSec`, `pagesVisited`, `projectsViewed`, `actions`, `cvDownloaded`, `contactClicked`, `city`, `country`, `isp`) may change.
- **Immutable Audit Fields**: `sessionKey`, `visitorId`, and `createdAt` can never be mutated after creation.
- **Server Time Enforcement**: `createdAt` (on create) and `lastActiveAt` (on create & update) MUST equal `request.time`.
- **Strict String & Array Caps**: Every string and array is strictly bounded to prevent resource exhaustion ("Denial of Wallet").

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/visitorSessions` -> `PERMISSION_DENIED`.
2. **Non-Owner Signed-In Read**: Signed-in user with `random@gmail.com` calling `get` or `list` on `/visitorSessions` -> `PERMISSION_DENIED`.
3. **Spoofed Unverified Admin Email**: User token with `email == 'lumintzbelajar@gmail.com'` and `email_verified == false` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Create**: Create `visitorSessions/{id}` with extra field `isAdmin: true` -> `PERMISSION_DENIED` (`keys().hasOnly(...)`).
5. **Shadow Field Injection on Update**: Update `visitorSessions/{id}` adding `extraField: 'hack'` -> `PERMISSION_DENIED`.
6. **Immutable Field Hijack on Update**: Update changing `createdAt` or `visitorId` -> `PERMISSION_DENIED`.
7. **Cross-Session Tampering**: Update `visitorSessions/{id}` with wrong `sessionKey` -> `PERMISSION_DENIED`.
8. **Fake Future/Past Timestamp**: Create with client-forged `createdAt` != `request.time` -> `PERMISSION_DENIED`.
9. **ID Poisoning**: Create with `sessionId` containing spaces, dots, or >64 chars -> `PERMISSION_DENIED` (`isValidId`).
10. **Array Overflow Attack**: Create/update with `actions` array of 50 items (>30 max) -> `PERMISSION_DENIED`.
11. **Oversized String Payload (Denial of Wallet)**: Create with 5KB `referrer` or `isp` string -> `PERMISSION_DENIED`.
12. **Self-Assigned Admin Escalation**: Non-admin attempting `set` on `/admins/{uid}` -> `PERMISSION_DENIED`.
