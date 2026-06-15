CREATE TABLE IF NOT EXISTS contact_submissions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  consent TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON contact_submissions(created_at);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending',
  verification_token_hash TEXT,
  unsubscribe_token_hash TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  created_at TEXT NOT NULL,
  verified_at TEXT,
  unsubscribed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_status
  ON newsletter_subscribers(status);

CREATE TABLE IF NOT EXISTS volunteer_interests (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  location TEXT,
  interest_areas TEXT NOT NULL,
  availability TEXT,
  message TEXT,
  consent TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_volunteer_interests_created_at
  ON volunteer_interests(created_at);

CREATE TABLE IF NOT EXISTS resource_suggestions (
  id TEXT PRIMARY KEY,
  submitter_name TEXT,
  submitter_email TEXT,
  organization_name TEXT NOT NULL,
  resource_url TEXT NOT NULL,
  resource_scope TEXT NOT NULL,
  reason TEXT NOT NULL,
  relationship_disclosure TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_resource_suggestions_created_at
  ON resource_suggestions(created_at);

CREATE TABLE IF NOT EXISTS broken_link_reports (
  id TEXT PRIMARY KEY,
  resource_slug TEXT NOT NULL,
  report_type TEXT NOT NULL,
  notes TEXT,
  reporter_email TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_broken_link_reports_resource_slug
  ON broken_link_reports(resource_slug);
