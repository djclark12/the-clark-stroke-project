-- Review these retention windows before running in production.
DELETE FROM contact_submissions
WHERE datetime(created_at) < datetime('now', '-365 days');

DELETE FROM volunteer_interests
WHERE datetime(created_at) < datetime('now', '-730 days');

DELETE FROM resource_suggestions
WHERE datetime(created_at) < datetime('now', '-730 days');

DELETE FROM broken_link_reports
WHERE datetime(created_at) < datetime('now', '-365 days');
