# Privacy and Retention

The site is designed around minimal collection.

Do not collect:

- Medical records
- Diagnoses
- Medication details
- Insurance identifiers
- Government identifiers
- Payment details
- Exact birth dates
- Detailed patient histories
- Files or medical images

Retention defaults are configured in `src/config/site.ts`:

- Contact submissions: 365 days
- Volunteer interest: 730 days
- Resource suggestions: 730 days

Use `scripts/cleanup-expired-data.sql` as the starting point for deleting expired records. Review the SQL before running it in production.

Deletion requests should be handled through the configured contact email. Verify the requester, locate matching records, export an audit note without personal details, and delete the relevant rows from D1.

The project does not claim HIPAA compliance and does not claim to be a covered entity or business associate.
