-- inclusifa SQLite3 schema generated from Supabase/PostgreSQL schema
-- Note: Some PostgreSQL-specific features (e.g., enums, RLS, jsonb, uuid, gin indexes) are adapted for SQLite3 compatibility.

-- 1. Users & Authentication
CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  avatar_url TEXT,
  bio TEXT,
  organization TEXT,
  job_title TEXT,
  location TEXT,
  timezone TEXT DEFAULT 'UTC',
  preferences TEXT DEFAULT '{}',
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Authentication Users Table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 2. Organizations & Teams
CREATE TABLE IF NOT EXISTS organizations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  domain TEXT,
  industry TEXT,
  size TEXT,
  founded_date TEXT,
  description TEXT,
  website TEXT,
  logo_url TEXT,
  settings TEXT DEFAULT '{}',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS organization_members (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  user_id TEXT,
  role TEXT NOT NULL,
  permissions TEXT DEFAULT '{}',
  joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(organization_id, user_id),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- 3. Opportunities Management
CREATE TABLE IF NOT EXISTS opportunities (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  created_by TEXT,
  assigned_to TEXT,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  source TEXT,
  source_url TEXT,
  funding_amount_min REAL,
  funding_amount_max REAL,
  equity_percentage REAL,
  status TEXT NOT NULL DEFAULT 'saved',
  stage TEXT,
  probability INTEGER,
  urgency TEXT,
  deadline TEXT,
  tags TEXT DEFAULT '{}',
  notes TEXT,
  submission_link TEXT,
  external_id TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  submitted_at TEXT,
  decision_date TEXT,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES profiles(id),
  FOREIGN KEY (assigned_to) REFERENCES profiles(id)
);

-- 4. CRM & Contact Management
CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  created_by TEXT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  job_title TEXT,
  company TEXT,
  company_website TEXT,
  industry TEXT,
  relationship_strength TEXT DEFAULT 'new',
  relationship_type TEXT,
  source TEXT,
  notes TEXT,
  tags TEXT DEFAULT '{}',
  avatar_url TEXT,
  last_contact_date TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES profiles(id)
);

CREATE TABLE IF NOT EXISTS crm_activities (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  created_by TEXT,
  contact_id TEXT,
  opportunity_id TEXT,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  outcome TEXT,
  scheduled_at TEXT,
  completed_at TEXT,
  duration_minutes INTEGER,
  location TEXT,
  meeting_url TEXT,
  next_steps TEXT,
  follow_up_date TEXT,
  attachments TEXT DEFAULT '[]',
  metadata TEXT DEFAULT '{}',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES profiles(id),
  FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE,
  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE SET NULL
);

-- 5. Document Management
CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  uploaded_by TEXT,
  opportunity_id TEXT,
  name TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT,
  storage_path TEXT NOT NULL,
  category TEXT,
  document_type TEXT,
  tags TEXT DEFAULT '{}',
  status TEXT DEFAULT 'draft',
  version INTEGER DEFAULT 1,
  parent_document_id TEXT,
  visibility TEXT DEFAULT 'private',
  shared_with TEXT DEFAULT '{}',
  description TEXT,
  extracted_text TEXT,
  metadata TEXT DEFAULT '{}',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  last_accessed_at TEXT,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (uploaded_by) REFERENCES profiles(id),
  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE SET NULL,
  FOREIGN KEY (parent_document_id) REFERENCES documents(id)
);

-- 6. Invite & Networking System
CREATE TABLE IF NOT EXISTS invite_campaigns (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  created_by TEXT,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  target_audience TEXT,
  email_template TEXT NOT NULL,
  landing_page_config TEXT DEFAULT '{}',
  tracking_enabled INTEGER DEFAULT 1,
  status TEXT DEFAULT 'draft',
  launched_at TEXT,
  expires_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES profiles(id)
);

CREATE TABLE IF NOT EXISTS invite_links (
  id TEXT PRIMARY KEY,
  campaign_id TEXT,
  code TEXT UNIQUE NOT NULL,
  url TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  expires_at TEXT,
  max_uses INTEGER,
  click_count INTEGER DEFAULT 0,
  signup_count INTEGER DEFAULT 0,
  conversion_rate REAL DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (campaign_id) REFERENCES invite_campaigns(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS invitations (
  id TEXT PRIMARY KEY,
  campaign_id TEXT,
  invite_link_id TEXT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT DEFAULT 'sent',
  source TEXT,
  sent_at TEXT DEFAULT CURRENT_TIMESTAMP,
  opened_at TEXT,
  clicked_at TEXT,
  signed_up_at TEXT,
  notes TEXT,
  metadata TEXT DEFAULT '{}',
  UNIQUE(campaign_id, email),
  FOREIGN KEY (campaign_id) REFERENCES invite_campaigns(id) ON DELETE CASCADE,
  FOREIGN KEY (invite_link_id) REFERENCES invite_links(id) ON DELETE SET NULL
);

-- 7. Analytics & Tracking
CREATE TABLE IF NOT EXISTS analytics_events (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  user_id TEXT,
  event_type TEXT NOT NULL,
  event_name TEXT NOT NULL,
  category TEXT,
  entity_type TEXT,
  entity_id TEXT,
  properties TEXT DEFAULT '{}',
  user_agent TEXT,
  ip_address TEXT,
  session_id TEXT,
  occurred_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES profiles(id)
);

CREATE TABLE IF NOT EXISTS analytics_metrics (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  metric_name TEXT NOT NULL,
  metric_value REAL NOT NULL,
  metric_unit TEXT,
  dimensions TEXT DEFAULT '{}',
  period_type TEXT NOT NULL,
  period_start TEXT NOT NULL,
  period_end TEXT NOT NULL,
  calculated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(organization_id, metric_name, period_type, period_start),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- 8. Notifications & Communication
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  recipient_id TEXT,
  organization_id TEXT,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  entity_type TEXT,
  entity_id TEXT,
  action_url TEXT,
  status TEXT DEFAULT 'unread',
  priority TEXT DEFAULT 'normal',
  scheduled_for TEXT DEFAULT CURRENT_TIMESTAMP,
  delivered_at TEXT,
  read_at TEXT,
  metadata TEXT DEFAULT '{}',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (recipient_id) REFERENCES profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

-- 9. System Configuration
CREATE TABLE IF NOT EXISTS app_settings (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  category TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  description TEXT,
  is_system INTEGER DEFAULT 0,
  is_encrypted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(organization_id, category, key),
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  organization_id TEXT,
  user_id TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  old_values TEXT,
  new_values TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES profiles(id)
);

-- Indexes for Performance (SQLite3 syntax)
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_organization ON profiles(organization);
CREATE INDEX IF NOT EXISTS idx_organization_members_org_id ON organization_members(organization_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_org_id ON opportunities(organization_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_status ON opportunities(status);
CREATE INDEX IF NOT EXISTS idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX IF NOT EXISTS idx_opportunities_created_by ON opportunities(created_by);
CREATE INDEX IF NOT EXISTS idx_contacts_org_id ON contacts(organization_id);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_last_contact ON contacts(last_contact_date);
CREATE INDEX IF NOT EXISTS idx_crm_activities_contact_id ON crm_activities(contact_id);
CREATE INDEX IF NOT EXISTS idx_crm_activities_opportunity_id ON crm_activities(opportunity_id);
CREATE INDEX IF NOT EXISTS idx_documents_org_id ON documents(organization_id);
CREATE INDEX IF NOT EXISTS idx_documents_category ON documents(category);
CREATE INDEX IF NOT EXISTS idx_documents_opportunity_id ON documents(opportunity_id);
CREATE INDEX IF NOT EXISTS idx_invite_campaigns_org_id ON invite_campaigns(organization_id);
CREATE INDEX IF NOT EXISTS idx_invitations_email ON invitations(email);
CREATE INDEX IF NOT EXISTS idx_invitations_status ON invitations(status);
CREATE INDEX IF NOT EXISTS idx_analytics_events_org_id ON analytics_events(organization_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_occurred_at ON analytics_events(occurred_at);
CREATE INDEX IF NOT EXISTS idx_analytics_metrics_org_period ON analytics_metrics(organization_id, period_type, period_start);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON notifications(recipient_id);
CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status);
CREATE INDEX IF NOT EXISTS idx_notifications_scheduled ON notifications(scheduled_for);
