# Security Specification — JBS Developers (Jagdamba Build Solutions)

## 1. Data Invariants
1. **Gallery Photos (`/galleryPhotos/{photoId}`)**: Publicly readable (`get`, `list`) for portfolio display; only verified admins can `create`, `update`, or `delete`. `createdBy` must equal `request.auth.uid` on create and remain immutable. `createdAt` is immutable and equals `request.time`. `imageUrl` must start with `https://`, `/src/assets/`, or `/api/uploads/`.
2. **Enquiries (`/enquiries/{enquiryId}`)**: Contains PII (`fullName`, `phone`, `email`). Anyone may `create` a validated enquiry with `status == 'New'` and `createdAt == request.time`. Only verified admins may `get`, `list`, `update` (`status` only), or `delete`.
3. **Job Applications (`/jobApplications/{applicationId}`)**: Contains PII (`fullName`, `phone`, `email`, `resumeLink`). Anyone may `create` a validated application with `status == 'Submitted'` and `createdAt == request.time`. Only verified admins may `get`, `list`, `update` (`status` only), or `delete`.
4. **Admins (`/admins/{userId}`)**: Verified self-read (`get`) or admin read (`get`, `list`). Only verified owner/admin can create, update, or delete admin records. No user may self-assign admin privileges.
5. **Default Deny**: Every other path is strictly denied for read and write.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated gallery write**: `{ title: "Hack", category: "Residential", ... }` → DENIED.
2. **Unverified admin email spoof**: Auth token has owner email but `email_verified: false` → DENIED.
3. **Shadow field on gallery photo**: Includes `isFeatured: true` → DENIED by `keys().hasOnly(...)`.
4. **JavaScript URI in imageUrl**: `{ imageUrl: "javascript:alert(1)" }` → DENIED by regex check.
5. **Oversized document ID**: `photoId` length > 128 chars or contains spaces/slashes → DENIED by `isValidId()`.
6. **Spoofed createdBy on gallery photo**: `createdBy != request.auth.uid` → DENIED.
7. **Client-forged createdAt timestamp**: `createdAt != request.time` → DENIED.
8. **Public read of enquiries (PII leak)**: Non-admin calls `get` or `list` on `/enquiries` → DENIED.
9. **Public read of job applications (PII leak)**: Non-admin calls `get` or `list` on `/jobApplications` → DENIED.
10. **Enquiry status shortcut**: Public creates enquiry with `status: "Closed"` → DENIED.
11. **Shadow field on enquiry**: Public adds `priority: "high"` or `adminNote: "approved"` → DENIED.
12. **Self-promotion in `/admins/{uid}`**: Signed-in non-admin creates `/admins/{ownUid}` → DENIED.
