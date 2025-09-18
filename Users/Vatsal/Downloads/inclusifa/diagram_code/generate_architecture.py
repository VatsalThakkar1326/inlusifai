#!/usr/bin/env python3
"""
InclusifAI Azure Architecture Diagram Generator

This script generates comprehensive architecture diagrams for the InclusifAI platform
using Azure services and Graphviz for visualization.
"""

import os
from graphviz import Digraph
from datetime import datetime

def create_output_directory():
    """Create diagrams output directory if it doesn't exist."""
    if not os.path.exists('diagrams'):
        os.makedirs('diagrams')

def generate_azure_architecture():
    """Generate a simplified, high-level Azure infrastructure diagram."""
    print("Generating Simple Azure Architecture Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Architecture', comment='InclusifAI Simple Azure Infrastructure')
    dot.attr(rankdir='TB', size='12,10', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Simple color scheme
    colors = {
        'users': '#E8F4FD',       # Light blue for users
        'frontend': '#FFF2CC',    # Light yellow for frontend
        'backend': '#D5E8D4',     # Light green for backend
        'data': '#E1D5E7',        # Light purple for data
        'ai': '#FFE6CC'           # Light orange for AI
    }
    
    # Users Layer - Simple
    dot.node('users', 'AI Founders & Funders\n👥 100+ Users', fillcolor=colors['users'], fontsize='14')
    
    # Frontend Layer - Simple  
    dot.node('web_app', 'Web Application\n🌐 React Frontend\n(Login, Dashboard, Features)', fillcolor=colors['frontend'], fontsize='14')
    
    # Backend Layer - Simple
    dot.node('app_service', 'Azure App Service\n⚙️ Python API Server\n(Business Logic)', fillcolor=colors['backend'], fontsize='14')
    
    # AI Services - Simple
    dot.node('ai_services', 'AI Services\n🤖 OpenAI GPT-4\n(Draft Generation)', fillcolor=colors['ai'], fontsize='14')
    
    # Database - Simple
    dot.node('database', 'Database\n🗄️ PostgreSQL\n(All Data Storage)', fillcolor=colors['data'], fontsize='14')
    
    # File Storage - Simple
    dot.node('storage', 'File Storage\n📁 Azure Blob Storage\n(Documents & Files)', fillcolor=colors['data'], fontsize='14')
    
    # Simple connections
    dot.edge('users', 'web_app', 'Browse & Interact', fontsize='10')
    dot.edge('web_app', 'app_service', 'API Requests', fontsize='10')
    dot.edge('app_service', 'ai_services', 'Generate Content', fontsize='10')
    dot.edge('app_service', 'database', 'Store/Retrieve Data', fontsize='10')
    dot.edge('app_service', 'storage', 'Upload/Download Files', fontsize='10')
    
    # Add title
    dot.attr(label='InclusifAI - Simple Azure Architecture\\nFunding Platform for AI Founders\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d %H:%M'))
    dot.attr(labelloc='t', fontsize='18', fontname='Arial Bold')
    
    return dot

def generate_development_flow():
    """Generate a simplified development flow diagram."""
    print("Generating Simple Development Flow Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Development_Flow', comment='InclusifAI Simple Development Process')
    dot.attr(rankdir='TB', size='10,12', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Simple phase colors
    colors = {
        'setup': '#E8F4FD',      # Light blue
        'backend': '#D5E8D4',    # Light green  
        'frontend': '#FFF2CC',   # Light yellow
        'testing': '#FFE6CC',    # Light orange
        'launch': '#E1D5E7'      # Light purple
    }
    
    # Simple 5-phase development
    dot.node('phase1', 'Week 1-2: Setup\n🔧 Azure Infrastructure\n📦 Docker & Database\n🔐 Authentication', 
             fillcolor=colors['setup'], fontsize='12')
    
    dot.node('phase2', 'Week 2-4: Backend\n⚙️ Python APIs\n🗄️ Database Integration\n🤖 AI Services Setup', 
             fillcolor=colors['backend'], fontsize='12')
    
    dot.node('phase3', 'Week 3-5: Frontend\n🌐 React Web App\n📱 User Interface\n🔗 API Integration', 
             fillcolor=colors['frontend'], fontsize='12')
    
    dot.node('phase4', 'Week 5-7: Testing\n🧪 Quality Assurance\n🔒 Security Testing\n📊 Performance Check', 
             fillcolor=colors['testing'], fontsize='12')
    
    dot.node('phase5', 'Week 6-8: Launch\n🚀 Production Deployment\n👥 Beta with 100 Users\n📈 Monitoring & Feedback', 
             fillcolor=colors['launch'], fontsize='12')
    
    # Add milestones
    dot.node('milestone1', '✅ Infrastructure Ready', shape='diamond', fillcolor='gold', fontsize='10')
    dot.node('milestone2', '✅ APIs Complete', shape='diamond', fillcolor='gold', fontsize='10')
    dot.node('milestone3', '✅ UI Complete', shape='diamond', fillcolor='gold', fontsize='10')
    dot.node('milestone4', '✅ Testing Done', shape='diamond', fillcolor='gold', fontsize='10')
    dot.node('milestone5', '✅ Beta Launch', shape='diamond', fillcolor='gold', fontsize='10')
    
    # Sequential flow
    dot.edge('phase1', 'milestone1', 'Complete')
    dot.edge('milestone1', 'phase2', 'Start Backend')
    dot.edge('phase2', 'milestone2', 'Complete')
    dot.edge('milestone2', 'phase3', 'Start Frontend')
    dot.edge('phase3', 'milestone3', 'Complete')
    dot.edge('milestone3', 'phase4', 'Start Testing')
    dot.edge('phase4', 'milestone4', 'Complete')
    dot.edge('milestone4', 'phase5', 'Deploy')
    dot.edge('phase5', 'milestone5', 'Launch!')
    
    # Parallel work (dashed lines)
    dot.edge('phase2', 'phase3', 'Parallel Development', style='dashed', color='gray')
    dot.edge('phase3', 'phase4', 'Parallel Testing', style='dashed', color='gray')
    
    # Add title
    dot.attr(label='InclusifAI - Simple Development Timeline\\n8-Week MVP Development Process\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d %H:%M'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def generate_data_flow():
    """Generate the data flow diagram showing how information moves through the system."""
    print("Generating Data Flow Diagram...")
    
    dot = Digraph('InclusifAI_Data_Flow', comment='InclusifAI Data Flow')
    dot.attr(rankdir='LR', size='16,12', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial')
    dot.attr('edge', fontname='Arial')
    
    # Data flow colors
    colors = {
        'input': '#FFE4E1',      # Misty rose for inputs
        'process': '#E0FFFF',    # Light cyan for processing
        'storage': '#F0FFF0',    # Honeydew for storage
        'output': '#FFF8DC',     # Cornsilk for outputs
        'external': '#E6E6FA'    # Lavender for external
    }
    
    # Input Sources
    with dot.subgraph(name='cluster_inputs') as inputs:
        inputs.attr(label='Data Input Sources', style='filled', color='lightgrey')
        inputs.node('founder_profile', 'Founder Profile\n(Registration Data)', fillcolor=colors['input'])
        inputs.node('opportunity_data', 'Opportunity Data\n(Manual Entry)', fillcolor=colors['input'])
        inputs.node('meeting_logs', 'Meeting Logs\n(CRM Entries)', fillcolor=colors['input'])
        inputs.node('documents', 'Documents\n(PDF, DOCX uploads)', fillcolor=colors['input'])
        inputs.node('ai_prompts', 'AI Prompts\n(Draft Requests)', fillcolor=colors['input'])
        inputs.node('funder_invites', 'Funder Invites\n(Email/Link sharing)', fillcolor=colors['input'])
    
    # Processing Layer
    with dot.subgraph(name='cluster_processing') as processing:
        processing.attr(label='Data Processing Layer', style='filled', color='lightblue')
        processing.node('auth_processor', 'Authentication\nProcessor', fillcolor=colors['process'])
        processing.node('opportunity_processor', 'Opportunity\nProcessor', fillcolor=colors['process'])
        processing.node('crm_processor', 'CRM Data\nProcessor', fillcolor=colors['process'])
        processing.node('ai_processor', 'AI Content\nProcessor', fillcolor=colors['process'])
        processing.node('document_processor', 'Document\nProcessor', fillcolor=colors['process'])
        processing.node('invite_processor', 'Invite Link\nProcessor', fillcolor=colors['process'])
        processing.node('analytics_processor', 'Analytics\nProcessor', fillcolor=colors['process'])
    
    # External Services
    with dot.subgraph(name='cluster_external') as external:
        external.attr(label='External Services', style='filled', color='lightsteelblue')
        external.node('azure_adb2c', 'Azure AD B2C\n(Identity Verification)', fillcolor=colors['external'])
        external.node('openai_api', 'OpenAI GPT-4\n(Content Generation)', fillcolor=colors['external'])
        external.node('form_recognizer_api', 'Form Recognizer\n(Document Analysis)', fillcolor=colors['external'])
        external.node('email_service', 'Email Service\n(Notifications)', fillcolor=colors['external'])
    
    # Storage Layer
    with dot.subgraph(name='cluster_storage') as storage:
        storage.attr(label='Data Storage Layer', style='filled', color='lightgreen')
        storage.node('user_profiles_db', 'User Profiles\n(PostgreSQL)', fillcolor=colors['storage'])
        storage.node('opportunities_db', 'Opportunities\n(PostgreSQL)', fillcolor=colors['storage'])
        storage.node('meetings_db', 'Meeting Logs\n(PostgreSQL)', fillcolor=colors['storage'])
        storage.node('submissions_db', 'Submissions\n(PostgreSQL)', fillcolor=colors['storage'])
        storage.node('documents_blob', 'Documents\n(Blob Storage)', fillcolor=colors['storage'])
        storage.node('analytics_db', 'Analytics Data\n(Cosmos DB)', fillcolor=colors['storage'])
        storage.node('cache_redis', 'Session Cache\n(Redis)', fillcolor=colors['storage'])
    
    # Output Layer
    with dot.subgraph(name='cluster_outputs') as outputs:
        outputs.attr(label='Data Outputs', style='filled', color='lightyellow')
        outputs.node('dashboard_data', 'Dashboard Data\n(JSON API)', fillcolor=colors['output'])
        outputs.node('opportunity_lists', 'Opportunity Lists\n(Filtered/Sorted)', fillcolor=colors['output'])
        outputs.node('meeting_reports', 'Meeting Reports\n(CRM Views)', fillcolor=colors['output'])
        outputs.node('ai_drafts', 'Generated Drafts\n(AI Content)', fillcolor=colors['output'])
        outputs.node('document_links', 'Document Links\n(Download URLs)', fillcolor=colors['output'])
        outputs.node('invite_links', 'Shareable Links\n(Funder Access)', fillcolor=colors['output'])
        outputs.node('analytics_reports', 'Analytics Reports\n(Usage Metrics)', fillcolor=colors['output'])
    
    # Input to Processing flows
    dot.edge('founder_profile', 'auth_processor', 'Profile Creation')
    dot.edge('opportunity_data', 'opportunity_processor', 'Entry Processing')
    dot.edge('meeting_logs', 'crm_processor', 'Log Processing')
    dot.edge('ai_prompts', 'ai_processor', 'Prompt Analysis')
    dot.edge('documents', 'document_processor', 'File Upload')
    dot.edge('funder_invites', 'invite_processor', 'Link Generation')
    
    # Processing to External Services
    dot.edge('auth_processor', 'azure_adb2c', 'Identity Check')
    dot.edge('ai_processor', 'openai_api', 'Content Request')
    dot.edge('document_processor', 'form_recognizer_api', 'Document Analysis')
    dot.edge('invite_processor', 'email_service', 'Email Notifications')
    
    # External Services back to Processing
    dot.edge('azure_adb2c', 'auth_processor', 'Auth Response', style='dashed')
    dot.edge('openai_api', 'ai_processor', 'Generated Content', style='dashed')
    dot.edge('form_recognizer_api', 'document_processor', 'Extracted Data', style='dashed')
    dot.edge('email_service', 'invite_processor', 'Delivery Status', style='dashed')
    
    # Processing to Storage
    dot.edge('auth_processor', 'user_profiles_db', 'Store Profile')
    dot.edge('opportunity_processor', 'opportunities_db', 'Store Opportunities')
    dot.edge('crm_processor', 'meetings_db', 'Store Meetings')
    dot.edge('ai_processor', 'submissions_db', 'Store Drafts')
    dot.edge('document_processor', 'documents_blob', 'Store Files')
    dot.edge('document_processor', 'submissions_db', 'Store Metadata')
    dot.edge('invite_processor', 'user_profiles_db', 'Update Invites')
    
    # Analytics processing
    dot.edge('opportunity_processor', 'analytics_processor', 'Usage Data')
    dot.edge('crm_processor', 'analytics_processor', 'Interaction Data')
    dot.edge('ai_processor', 'analytics_processor', 'AI Usage Data')
    dot.edge('analytics_processor', 'analytics_db', 'Store Metrics')
    
    # Caching flows
    dot.edge('auth_processor', 'cache_redis', 'Session Data')
    dot.edge('opportunity_processor', 'cache_redis', 'Query Cache')
    
    # Storage to Output
    dot.edge('user_profiles_db', 'dashboard_data', 'Profile Data')
    dot.edge('opportunities_db', 'opportunity_lists', 'Opportunity Data')
    dot.edge('meetings_db', 'meeting_reports', 'Meeting Data')
    dot.edge('submissions_db', 'ai_drafts', 'Draft Content')
    dot.edge('documents_blob', 'document_links', 'File Access')
    dot.edge('user_profiles_db', 'invite_links', 'Invite Data')
    dot.edge('analytics_db', 'analytics_reports', 'Metrics Data')
    
    # Cache to Output (for performance)
    dot.edge('cache_redis', 'dashboard_data', 'Cached Data', style='dashed')
    dot.edge('cache_redis', 'opportunity_lists', 'Cached Queries', style='dashed')
    
    # Add title
    dot.attr(label='InclusifAI Data Flow Diagram\\nHow Information Moves Through the Platform\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d %H:%M'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def generate_component_details():
    """Generate detailed component relationship diagram."""
    print("Generating Component Details Diagram...")
    
    dot = Digraph('InclusifAI_Component_Details', comment='InclusifAI Component Details')
    dot.attr(rankdir='TB', size='14,20', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial')
    dot.attr('edge', fontname='Arial')
    
    # Component colors by type
    colors = {
        'feature': '#FFB6C1',     # Light pink for features
        'api': '#87CEEB',         # Sky blue for APIs
        'service': '#98FB98',     # Pale green for services
        'data': '#DDA0DD',        # Plum for data
        'ui': '#F0E68C'           # Khaki for UI components
    }
    
    # Feature 1: Smart Opportunity Tracker
    with dot.subgraph(name='cluster_opportunity') as opportunity:
        opportunity.attr(label='Smart Opportunity Tracker', style='filled', color='lightcoral')
        
        # UI Components
        opportunity.node('opp_list_ui', 'Opportunity List UI\n• Grid/Card View\n• Sorting & Filtering\n• Status Indicators', fillcolor=colors['ui'])
        opportunity.node('opp_form_ui', 'Opportunity Form UI\n• Add/Edit Dialog\n• Validation\n• Auto-save', fillcolor=colors['ui'])
        opportunity.node('opp_detail_ui', 'Opportunity Detail UI\n• Full Information\n• Status Timeline\n• Notes Section', fillcolor=colors['ui'])
        
        # API Layer
        opportunity.node('opp_api', 'Opportunity API\n• CRUD Operations\n• Search/Filter\n• Bulk Operations', fillcolor=colors['api'])
        
        # Business Logic
        opportunity.node('opp_service', 'Opportunity Service\n• Validation Logic\n• Status Management\n• Deadline Tracking', fillcolor=colors['service'])
        
        # Data Model
        opportunity.node('opp_model', 'Opportunity Model\n• Fields: Name, Type, Source\n• Deadline, Status, Notes\n• Relationships', fillcolor=colors['data'])
    
    # Feature 2: CRM Fundraising Log
    with dot.subgraph(name='cluster_crm') as crm:
        crm.attr(label='CRM Fundraising Log', style='filled', color='lightblue')
        
        # UI Components
        crm.node('crm_log_ui', 'Meeting Log UI\n• Timeline View\n• Quick Entry Form\n• Contact Management', fillcolor=colors['ui'])
        crm.node('crm_calendar_ui', 'Calendar Integration UI\n• Meeting Scheduling\n• Reminder System\n• Follow-up Tracking', fillcolor=colors['ui'])
        
        # API Layer
        crm.node('crm_api', 'CRM API\n• Meeting CRUD\n• Contact Management\n• Activity Tracking', fillcolor=colors['api'])
        
        # Business Logic
        crm.node('crm_service', 'CRM Service\n• Meeting Management\n• Follow-up Logic\n• Relationship Tracking', fillcolor=colors['service'])
        
        # Data Model
        crm.node('crm_model', 'CRM Model\n• Meetings, Contacts\n• Activities, Notes\n• Relationship Mapping', fillcolor=colors['data'])
    
    # Feature 3: AI Draft Assistant
    with dot.subgraph(name='cluster_ai') as ai:
        ai.attr(label='AI Draft Assistant', style='filled', color='lightgreen')
        
        # UI Components
        ai.node('ai_prompt_ui', 'Prompt Interface UI\n• Template Selection\n• Custom Prompts\n• Draft Preview', fillcolor=colors['ui'])
        ai.node('ai_editor_ui', 'Draft Editor UI\n• Rich Text Editor\n• Version History\n• Export Options', fillcolor=colors['ui'])
        
        # API Layer
        ai.node('ai_api', 'AI Assistant API\n• Prompt Processing\n• Content Generation\n• Template Management', fillcolor=colors['api'])
        
        # Business Logic
        ai.node('ai_service', 'AI Service\n• Prompt Engineering\n• Content Processing\n• Quality Control', fillcolor=colors['service'])
        ai.node('template_service', 'Template Service\n• Pre-built Templates\n• Custom Templates\n• Version Management', fillcolor=colors['service'])
        
        # Data Model
        ai.node('ai_model', 'AI Content Model\n• Prompts, Responses\n• Templates, Drafts\n• Usage Analytics', fillcolor=colors['data'])
    
    # Feature 4: Submission Vault
    with dot.subgraph(name='cluster_submission') as submission:
        submission.attr(label='Submission Vault', style='filled', color='lightyellow')
        
        # UI Components
        submission.node('vault_ui', 'Document Vault UI\n• File Browser\n• Upload Interface\n• Tag Management', fillcolor=colors['ui'])
        submission.node('preview_ui', 'Document Preview UI\n• PDF Viewer\n• Metadata Display\n• Version History', fillcolor=colors['ui'])
        
        # API Layer
        submission.node('vault_api', 'Submission Vault API\n• File Upload/Download\n• Metadata Management\n• Search & Filter', fillcolor=colors['api'])
        
        # Business Logic
        submission.node('vault_service', 'Document Service\n• File Processing\n• Metadata Extraction\n• Security Checks', fillcolor=colors['service'])
        submission.node('storage_service', 'Storage Service\n• Blob Management\n• Access Control\n• Backup Strategy', fillcolor=colors['service'])
        
        # Data Model
        submission.node('vault_model', 'Document Model\n• File Metadata\n• Tags, Categories\n• Access Permissions', fillcolor=colors['data'])
    
    # Feature 5: Founder Invite Tool
    with dot.subgraph(name='cluster_invite') as invite:
        invite.attr(label='Founder Invite Tool', style='filled', color='lightsteelblue')
        
        # UI Components
        invite.node('invite_ui', 'Invite Interface UI\n• Funder Selection\n• Message Customization\n• Link Generation', fillcolor=colors['ui'])
        invite.node('invite_tracking_ui', 'Invite Tracking UI\n• Sent Invites\n• Response Status\n• Analytics', fillcolor=colors['ui'])
        
        # API Layer
        invite.node('invite_api', 'Invite API\n• Link Generation\n• Access Management\n• Tracking', fillcolor=colors['api'])
        
        # Business Logic
        invite.node('invite_service', 'Invite Service\n• Link Creation\n• Access Control\n• Expiration Management', fillcolor=colors['service'])
        invite.node('notification_service', 'Notification Service\n• Email Sending\n• SMS Integration\n• Push Notifications', fillcolor=colors['service'])
        
        # Data Model
        invite.node('invite_model', 'Invite Model\n• Links, Recipients\n• Access Logs\n• Permissions', fillcolor=colors['data'])
    
    # Cross-cutting Concerns
    with dot.subgraph(name='cluster_shared') as shared:
        shared.attr(label='Shared Services & Infrastructure', style='filled', color='lavender')
        
        shared.node('auth_service', 'Authentication Service\n• User Management\n• Role-based Access\n• Session Management', fillcolor=colors['service'])
        shared.node('cache_service', 'Cache Service\n• Redis Integration\n• Performance Optimization\n• Session Storage', fillcolor=colors['service'])
        shared.node('logging_service', 'Logging Service\n• Application Logs\n• Error Tracking\n• Performance Metrics', fillcolor=colors['service'])
        shared.node('config_service', 'Configuration Service\n• Environment Variables\n• Feature Flags\n• Secret Management', fillcolor=colors['service'])
    
    # UI to API connections
    dot.edge('opp_list_ui', 'opp_api', 'GET, POST')
    dot.edge('opp_form_ui', 'opp_api', 'POST, PUT')
    dot.edge('opp_detail_ui', 'opp_api', 'GET, PUT')
    
    dot.edge('crm_log_ui', 'crm_api', 'CRUD')
    dot.edge('crm_calendar_ui', 'crm_api', 'Scheduling')
    
    dot.edge('ai_prompt_ui', 'ai_api', 'Generate')
    dot.edge('ai_editor_ui', 'ai_api', 'Save/Load')
    
    dot.edge('vault_ui', 'vault_api', 'Upload/List')
    dot.edge('preview_ui', 'vault_api', 'Download/View')
    
    dot.edge('invite_ui', 'invite_api', 'Create/Send')
    dot.edge('invite_tracking_ui', 'invite_api', 'Track/Monitor')
    
    # API to Service connections
    dot.edge('opp_api', 'opp_service', 'Business Logic')
    dot.edge('crm_api', 'crm_service', 'Business Logic')
    dot.edge('ai_api', 'ai_service', 'AI Processing')
    dot.edge('ai_api', 'template_service', 'Template Mgmt')
    dot.edge('vault_api', 'vault_service', 'File Processing')
    dot.edge('vault_api', 'storage_service', 'Storage Mgmt')
    dot.edge('invite_api', 'invite_service', 'Link Management')
    dot.edge('invite_api', 'notification_service', 'Notifications')
    
    # Service to Data connections
    dot.edge('opp_service', 'opp_model', 'Data Access')
    dot.edge('crm_service', 'crm_model', 'Data Access')
    dot.edge('ai_service', 'ai_model', 'Data Access')
    dot.edge('template_service', 'ai_model', 'Template Data')
    dot.edge('vault_service', 'vault_model', 'Metadata')
    dot.edge('invite_service', 'invite_model', 'Invite Data')
    
    # Cross-cutting service connections
    dot.edge('opp_api', 'auth_service', 'Authentication')
    dot.edge('crm_api', 'auth_service', 'Authentication')
    dot.edge('ai_api', 'auth_service', 'Authentication')
    dot.edge('vault_api', 'auth_service', 'Authentication')
    dot.edge('invite_api', 'auth_service', 'Authentication')
    
    dot.edge('opp_service', 'cache_service', 'Caching')
    dot.edge('crm_service', 'cache_service', 'Caching')
    dot.edge('ai_service', 'logging_service', 'Logging')
    dot.edge('vault_service', 'logging_service', 'Logging')
    
    dot.edge('ai_service', 'config_service', 'API Keys')
    dot.edge('storage_service', 'config_service', 'Storage Config')
    dot.edge('notification_service', 'config_service', 'SMTP Config')
    
    # Feature integrations
    dot.edge('opp_service', 'ai_service', 'Draft for Opportunity', style='dashed', color='blue')
    dot.edge('crm_service', 'invite_service', 'Invite from Meeting', style='dashed', color='blue')
    dot.edge('ai_service', 'vault_service', 'Save Draft to Vault', style='dashed', color='blue')
    dot.edge('opp_service', 'vault_service', 'Link Documents', style='dashed', color='blue')
    
    # Add title
    dot.attr(label='InclusifAI Component Details\\nDetailed Architecture & Relationships\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d %H:%M'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def main():
    """Main function to generate all diagrams."""
    print("InclusifAI Architecture Diagram Generator")
    print("==========================================")
    
    # Create output directory
    create_output_directory()
    
    # Generate all diagrams
    diagrams = [
        ('azure_architecture', generate_azure_architecture()),
        ('development_flow', generate_development_flow()),
        ('data_flow', generate_data_flow()),
        ('component_details', generate_component_details())
    ]
    
    # Render and save diagrams
    for name, diagram in diagrams:
        try:
            print(f"Rendering {name}...")
            diagram.render(f'diagrams/{name}', format='png', cleanup=True)
            print(f"✅ {name}.png generated successfully")
        except Exception as e:
            print(f"❌ Error generating {name}: {str(e)}")
    
    print("\n🎉 All diagrams generated successfully!")
    print("📁 Check the 'diagrams/' directory for output files:")
    print("   • azure_architecture.png - Main Azure infrastructure")
    print("   • development_flow.png - Development process timeline")
    print("   • data_flow.png - Data movement through system")
    print("   • component_details.png - Detailed component relationships")
    
    print("\n💡 Next Steps for InclusifAI MVP:")
    print("   1. Review Azure architecture for resource planning")
    print("   2. Follow development flow for sprint planning")
    print("   3. Use data flow for database design")
    print("   4. Reference component details for development")
    print("   5. Estimate costs using Azure pricing calculator")
    print("   6. Set up CI/CD pipeline with GitHub Actions")

if __name__ == "__main__":
    main()
