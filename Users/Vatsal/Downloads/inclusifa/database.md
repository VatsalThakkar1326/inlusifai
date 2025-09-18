## Comprehensive Database Schema Design

I recommend using **Supabase (PostgreSQL)** for this application due to its excellent integration with React, built-in authentication, real-time capabilities, and Row Level Security (RLS). However, before I can implement any backend functionality, you'll need to connect your Lovable project to Supabase.

## Database Schema Architecture

### **Core Entity Tables**

#### **1. Users & Authentication**
```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role user_role NOT NULL DEFAULT 'user',
  avatar_url text,
  bio text,
  organization text,
  job_title text,
  location text,
  timezone text DEFAULT 'UTC',
  preferences jsonb DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TYPE user_role AS ENUM ('admin', 'user', 'viewer', 'collaborator');
```

#### **2. Organizations & Teams**
```sql
CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  domain text,
  industry text,
  size organization_size,
  founded_date date,
  description text,
  website text,
  logo_url text,
  settings jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE organization_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  role member_role NOT NULL,
  permissions jsonb DEFAULT '{}',
  joined_at timestamptz DEFAULT now(),
  UNIQUE(organization_id, user_id)
);

CREATE TYPE organization_size AS ENUM ('startup', 'small', 'medium', 'large', 'enterprise');
CREATE TYPE member_role AS ENUM ('owner', 'admin', 'member', 'viewer');
```

#### **3. Opportunities Management**
```sql
CREATE TABLE opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id),
  assigned_to uuid REFERENCES profiles(id),

  -- Basic Information
  name text NOT NULL,
  description text,
  type opportunity_type NOT NULL,
  source text,
  source_url text,

  -- Financial Details
  funding_amount_min numeric(15,2),
  funding_amount_max numeric(15,2),
  equity_percentage numeric(5,2),

  -- Status & Timeline
  status opportunity_status NOT NULL DEFAULT 'saved',
  stage opportunity_stage,
  probability integer CHECK (probability >= 0 AND probability <= 100),
  urgency urgency_level,
  deadline timestamptz,

  -- Metadata
  tags text[] DEFAULT '{}',
  notes text,
  submission_link text,
  external_id text,

  -- Tracking
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  submitted_at timestamptz,
  decision_date timestamptz
);

CREATE TYPE opportunity_type AS ENUM ('grant', 'vc', 'accelerator', 'angel', 'debt', 'crowdfunding', 'government', 'corporate');
CREATE TYPE opportunity_status AS ENUM ('saved', 'in-progress', 'submitted', 'under-review', 'won', 'rejected', 'waitlisted');
CREATE TYPE opportunity_stage AS ENUM ('research', 'application', 'meeting', 'due-diligence', 'term-sheet', 'closing');
CREATE TYPE urgency_level AS ENUM ('low', 'medium', 'high', 'critical');
```

#### **4. CRM & Contact Management**
```sql
CREATE TABLE contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id),

  -- Personal Information
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text,
  phone text,
  linkedin_url text,
  twitter_url text,

  -- Professional Information
  job_title text,
  company text,
  company_website text,
  industry text,

  -- Relationship
  relationship_strength relationship_level DEFAULT 'new',
  relationship_type contact_type,
  source contact_source,

  -- Metadata
  notes text,
  tags text[] DEFAULT '{}',
  avatar_url text,
  last_contact_date timestamptz,

  -- Tracking
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE crm_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id),
  contact_id uuid REFERENCES contacts(id) ON DELETE CASCADE,
  opportunity_id uuid REFERENCES opportunities(id) ON DELETE SET NULL,

  -- Activity Details
  type activity_type NOT NULL,
  title text NOT NULL,
  description text,
  outcome activity_outcome,

  -- Scheduling
  scheduled_at timestamptz,
  completed_at timestamptz,
  duration_minutes integer,
  location text,
  meeting_url text,

  -- Follow-up
  next_steps text,
  follow_up_date timestamptz,

  -- Metadata
  attachments jsonb DEFAULT '[]',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE TYPE relationship_level AS ENUM ('new', 'weak', 'moderate', 'strong', 'champion');
CREATE TYPE contact_type AS ENUM ('investor', 'mentor', 'advisor', 'partner', 'customer', 'vendor', 'other');
CREATE TYPE contact_source AS ENUM ('referral', 'event', 'linkedin', 'email', 'cold-outreach', 'website', 'other');
CREATE TYPE activity_type AS ENUM ('meeting', 'call', 'email', 'linkedin', 'event', 'demo', 'proposal');
CREATE TYPE activity_outcome AS ENUM ('positive', 'neutral', 'negative', 'follow-up-needed');
```

#### **5. Document Management**
```sql
CREATE TABLE documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  uploaded_by uuid REFERENCES profiles(id),
  opportunity_id uuid REFERENCES opportunities(id) ON DELETE SET NULL,

  -- File Information
  name text NOT NULL,
  original_name text NOT NULL,
  file_type text NOT NULL,
  file_size bigint NOT NULL,
  mime_type text,
  storage_path text NOT NULL,

  -- Classification
  category document_category,
  document_type text,
  tags text[] DEFAULT '{}',

  -- Status & Versioning
  status document_status DEFAULT 'draft',
  version integer DEFAULT 1,
  parent_document_id uuid REFERENCES documents(id),

  -- Access Control
  visibility document_visibility DEFAULT 'private',
  shared_with uuid[] DEFAULT '{}',

  -- Metadata
  description text,
  extracted_text text,
  metadata jsonb DEFAULT '{}',

  -- Tracking
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  last_accessed_at timestamptz
);

CREATE TYPE document_category AS ENUM ('business-plan', 'financial', 'legal', 'presentation', 'contract', 'application', 'other');
CREATE TYPE document_status AS ENUM ('draft', 'review', 'approved', 'final', 'archived');
CREATE TYPE document_visibility AS ENUM ('private', 'team', 'organization', 'public');
```

#### **6. Invite & Networking System**
```sql
CREATE TABLE invite_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id),

  -- Campaign Details
  name text NOT NULL,
  description text,
  type campaign_type NOT NULL,
  target_audience text,

  -- Configuration
  email_template jsonb NOT NULL,
  landing_page_config jsonb DEFAULT '{}',
  tracking_enabled boolean DEFAULT true,

  -- Status
  status campaign_status DEFAULT 'draft',
  launched_at timestamptz,
  expires_at timestamptz,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE invite_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES invite_campaigns(id) ON DELETE CASCADE,

  -- Link Details
  code text UNIQUE NOT NULL,
  url text NOT NULL,
  is_active boolean DEFAULT true,
  expires_at timestamptz,
  max_uses integer,

  -- Tracking
  click_count integer DEFAULT 0,
  signup_count integer DEFAULT 0,
  conversion_rate numeric(5,2) DEFAULT 0,

  created_at timestamptz DEFAULT now()
);

CREATE TABLE invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES invite_campaigns(id) ON DELETE CASCADE,
  invite_link_id uuid REFERENCES invite_links(id) ON DELETE SET NULL,

  -- Recipient Information
  name text NOT NULL,
  email text NOT NULL,

  -- Status Tracking
  status invitation_status DEFAULT 'sent',
  source invitation_source,

  -- Timeline
  sent_at timestamptz DEFAULT now(),
  opened_at timestamptz,
  clicked_at timestamptz,
  signed_up_at timestamptz,

  -- Metadata
  notes text,
  metadata jsonb DEFAULT '{}',

  UNIQUE(campaign_id, email)
);

CREATE TYPE campaign_type AS ENUM ('funders', 'founders', 'general', 'event');
CREATE TYPE campaign_status AS ENUM ('draft', 'active', 'paused', 'completed', 'archived');
CREATE TYPE invitation_status AS ENUM ('sent', 'delivered', 'opened', 'clicked', 'signed_up', 'bounced');
CREATE TYPE invitation_source AS ENUM ('email', 'whatsapp', 'linkedin', 'direct', 'other');
```

#### **7. Analytics & Tracking**
```sql
CREATE TABLE analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,

  -- Event Details
  event_type text NOT NULL,
  event_name text NOT NULL,
  category text,

  -- Context
  entity_type text,
  entity_id uuid,

  -- Metadata
  properties jsonb DEFAULT '{}',
  user_agent text,
  ip_address inet,
  session_id text,

  -- Timestamp
  occurred_at timestamptz DEFAULT now()
);

CREATE TABLE analytics_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,

  -- Metric Details
  metric_name text NOT NULL,
  metric_value numeric NOT NULL,
  metric_unit text,

  -- Dimensions
  dimensions jsonb DEFAULT '{}',

  -- Time Period
  period_type period_granularity NOT NULL,
  period_start timestamptz NOT NULL,
  period_end timestamptz NOT NULL,

  calculated_at timestamptz DEFAULT now(),

  UNIQUE(organization_id, metric_name, period_type, period_start)
);

CREATE TYPE period_granularity AS ENUM ('hour', 'day', 'week', 'month', 'quarter', 'year');
```

### **Supporting Tables**

#### **8. Notifications & Communication**
```sql
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,

  -- Notification Details
  type notification_type NOT NULL,
  title text NOT NULL,
  message text,

  -- Context
  entity_type text,
  entity_id uuid,
  action_url text,

  -- Status
  status notification_status DEFAULT 'unread',
  priority notification_priority DEFAULT 'normal',

  -- Scheduling
  scheduled_for timestamptz DEFAULT now(),
  delivered_at timestamptz,
  read_at timestamptz,

  -- Metadata
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE TYPE notification_type AS ENUM ('opportunity', 'deadline', 'meeting', 'document', 'invitation', 'system');
CREATE TYPE notification_status AS ENUM ('unread', 'read', 'archived', 'failed');
CREATE TYPE notification_priority AS ENUM ('low', 'normal', 'high', 'urgent');
```

#### **9. System Configuration**
```sql
CREATE TABLE app_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,

  -- Setting Details
  category text NOT NULL,
  key text NOT NULL,
  value jsonb NOT NULL,

  -- Metadata
  description text,
  is_system boolean DEFAULT false,
  is_encrypted boolean DEFAULT false,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),

  UNIQUE(organization_id, category, key)
);

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,

  -- Action Details
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,

  -- Changes
  old_values jsonb,
  new_values jsonb,

  -- Context
  ip_address inet,
  user_agent text,

  created_at timestamptz DEFAULT now()
);
```

### **Indexes for Performance**
```sql
-- User and organization indexes
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_organization ON profiles(organization);
CREATE INDEX idx_organization_members_org_id ON organization_members(organization_id);

-- Opportunity indexes
CREATE INDEX idx_opportunities_org_id ON opportunities(organization_id);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX idx_opportunities_created_by ON opportunities(created_by);
CREATE INDEX idx_opportunities_tags ON opportunities USING gin(tags);

-- Contact and CRM indexes
CREATE INDEX idx_contacts_org_id ON contacts(organization_id);
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_last_contact ON contacts(last_contact_date);
CREATE INDEX idx_crm_activities_contact_id ON crm_activities(contact_id);
CREATE INDEX idx_crm_activities_opportunity_id ON crm_activities(opportunity_id);

-- Document indexes
CREATE INDEX idx_documents_org_id ON documents(organization_id);
CREATE INDEX idx_documents_category ON documents(category);
CREATE INDEX idx_documents_opportunity_id ON documents(opportunity_id);
CREATE INDEX idx_documents_tags ON documents USING gin(tags);

-- Invite system indexes
CREATE INDEX idx_invite_campaigns_org_id ON invite_campaigns(organization_id);
CREATE INDEX idx_invitations_email ON invitations(email);
CREATE INDEX idx_invitations_status ON invitations(status);

-- Analytics indexes
CREATE INDEX idx_analytics_events_org_id ON analytics_events(organization_id);
CREATE INDEX idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_occurred_at ON analytics_events(occurred_at);
CREATE INDEX idx_analytics_metrics_org_period ON analytics_metrics(organization_id, period_type, period_start);

-- Notification indexes
CREATE INDEX idx_notifications_recipient ON notifications(recipient_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_scheduled ON notifications(scheduled_for);
```

### **Row Level Security (RLS) Policies**
```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
-- ... (enable for all tables)

-- Example RLS policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Organization members can view org data" ON opportunities
  FOR SELECT USING (
    organization_id IN (
      SELECT organization_id FROM organization_members 
      WHERE user_id = auth.uid()
    )
  );
```

### **Future-Proofing Considerations**

1. **Scalability**: JSONB columns for flexible metadata storage
2. **Multi-tenancy**: Organization-based data isolation
3. **Audit Trail**: Comprehensive logging for compliance
4. **Extensibility**: Enum types can be extended without migration
5. **Performance**: Strategic indexing for common queries
6. **Security**: RLS policies for data protection
7. **Integration**: Foreign key relationships maintain data integrity
8. **Analytics**: Separate analytics tables for reporting without impacting transactional performance

This schema supports all current features while providing flexibility for future enhancements like AI integration, advanced analytics, multi-organization support, and third-party integrations.

To implement this database schema, you'll need to connect your Lovable project to Supabase first. This will enable:

- **Authentication system** with email/password and social logins
- **Real-time data synchronization** across users
- **Secure API endpoints** with automatic RLS
- **File storage** for documents and avatars
- **Edge functions** for advanced backend logic
