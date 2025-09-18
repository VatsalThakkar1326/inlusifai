#!/usr/bin/env python3
"""
InclusifAI Simple Architecture Diagram Generator

This script generates simple, high-level architecture diagrams that are easy to understand
for stakeholders, investors, and team members.
"""

import os
from graphviz import Digraph
from datetime import datetime

def create_output_directory():
    """Create diagrams output directory if it doesn't exist."""
    if not os.path.exists('diagrams'):
        os.makedirs('diagrams')

def generate_simple_overview():
    """Generate a very simple, high-level overview diagram."""
    print("Generating Simple Overview Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Overview', comment='InclusifAI Simple Overview')
    dot.attr(rankdir='TB', size='10,8', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='14')
    dot.attr('edge', fontname='Arial', fontsize='12')
    
    # Simple colors
    colors = {
        'users': '#E8F4FD',       # Light blue
        'platform': '#D5E8D4',   # Light green
        'ai': '#FFE6CC',          # Light orange
        'data': '#E1D5E7'         # Light purple
    }
    
    # Main components - very simple
    dot.node('founders', '👥 AI Founders\n(100 Users)', fillcolor=colors['users'], fontsize='16')
    dot.node('platform', '🌐 InclusifAI Platform\n(Web Application)', fillcolor=colors['platform'], fontsize='16')
    dot.node('ai_assistant', '🤖 AI Assistant\n(GPT-4)', fillcolor=colors['ai'], fontsize='16')
    dot.node('database', '🗄️ Database\n(All Data)', fillcolor=colors['data'], fontsize='16')
    
    # Simple connections
    dot.edge('founders', 'platform', 'Access Platform', fontsize='12')
    dot.edge('platform', 'ai_assistant', 'Generate Content', fontsize='12')
    dot.edge('platform', 'database', 'Store/Retrieve Data', fontsize='12')
    
    # Add title
    dot.attr(label='InclusifAI - Simple Platform Overview\\nFunding Navigator for AI Founders\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d'))
    dot.attr(labelloc='t', fontsize='18', fontname='Arial Bold')
    
    return dot

def generate_simple_features():
    """Generate a simple features diagram."""
    print("Generating Simple Features Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Features', comment='InclusifAI Simple Features')
    dot.attr(rankdir='TB', size='12,10', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Feature colors
    colors = {
        'core': '#FFE6CC',        # Light orange
        'feature': '#E8F4FD',     # Light blue
        'support': '#D5E8D4'      # Light green
    }
    
    # Central platform
    dot.node('platform', '🌐 InclusifAI Platform\nFunding Navigator', fillcolor=colors['core'], fontsize='16')
    
    # 5 Main features around the platform
    dot.node('tracker', '📊 Opportunity Tracker\nTrack Grants & VCs', fillcolor=colors['feature'])
    dot.node('crm', '📝 Meeting Log\nCRM for Fundraising', fillcolor=colors['feature'])
    dot.node('ai', '🤖 AI Draft Assistant\nGenerate Proposals', fillcolor=colors['feature'])
    dot.node('vault', '📁 Submission Vault\nStore Documents', fillcolor=colors['feature'])
    dot.node('invite', '🔗 Funder Invites\nShare with Investors', fillcolor=colors['feature'])
    
    # Support features
    dot.node('auth', '🔐 Login System\nSecure Access', fillcolor=colors['support'])
    dot.node('dashboard', '📈 Dashboard\nOverview & Analytics', fillcolor=colors['support'])
    
    # Connect features to platform
    dot.edge('platform', 'tracker', '')
    dot.edge('platform', 'crm', '')
    dot.edge('platform', 'ai', '')
    dot.edge('platform', 'vault', '')
    dot.edge('platform', 'invite', '')
    dot.edge('platform', 'auth', '')
    dot.edge('platform', 'dashboard', '')
    
    # Add title
    dot.attr(label='InclusifAI - Platform Features\\n5 Core Features + Support Systems\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def generate_simple_tech_stack():
    """Generate a simple technology stack diagram."""
    print("Generating Simple Tech Stack Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Tech_Stack', comment='InclusifAI Simple Tech Stack')
    dot.attr(rankdir='TB', size='10,12', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Layer colors
    colors = {
        'frontend': '#FFF2CC',    # Light yellow
        'backend': '#D5E8D4',     # Light green
        'ai': '#FFE6CC',          # Light orange
        'data': '#E1D5E7',        # Light purple
        'cloud': '#E8F4FD'        # Light blue
    }
    
    # User Layer
    dot.node('users', '👥 Users\n(Web Browsers)', fillcolor=colors['frontend'], fontsize='14')
    
    # Frontend Layer
    dot.node('frontend', '🌐 Frontend\nReact Web App\n(User Interface)', fillcolor=colors['frontend'], fontsize='14')
    
    # Backend Layer
    dot.node('backend', '⚙️ Backend\nPython API\n(Business Logic)', fillcolor=colors['backend'], fontsize='14')
    
    # AI Layer
    dot.node('ai_services', '🤖 AI Services\nOpenAI GPT-4\n(Content Generation)', fillcolor=colors['ai'], fontsize='14')
    
    # Database Layer
    dot.node('database', '🗄️ Database\nPostgreSQL\n(Store All Data)', fillcolor=colors['data'], fontsize='14')
    
    # Cloud Layer
    dot.node('azure', '☁️ Azure Cloud\nHosting & Services\n(Infrastructure)', fillcolor=colors['cloud'], fontsize='14')
    
    # Connections
    dot.edge('users', 'frontend', 'Browse Website')
    dot.edge('frontend', 'backend', 'API Calls')
    dot.edge('backend', 'ai_services', 'Generate Content')
    dot.edge('backend', 'database', 'Store/Get Data')
    dot.edge('azure', 'frontend', 'Host Website')
    dot.edge('azure', 'backend', 'Host API')
    dot.edge('azure', 'database', 'Host Database')
    
    # Add title
    dot.attr(label='InclusifAI - Simple Technology Stack\\nHow Everything Works Together\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def generate_simple_user_flow():
    """Generate a simple user flow diagram."""
    print("Generating Simple User Flow Diagram...")
    
    dot = Digraph('InclusifAI_Simple_User_Flow', comment='InclusifAI Simple User Flow')
    dot.attr(rankdir='LR', size='14,8', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Flow colors
    colors = {
        'start': '#E8F4FD',       # Light blue
        'action': '#D5E8D4',      # Light green
        'ai': '#FFE6CC',          # Light orange
        'end': '#E1D5E7'          # Light purple
    }
    
    # User journey steps
    dot.node('signup', '1️⃣ Sign Up\nCreate Account', fillcolor=colors['start'])
    dot.node('profile', '2️⃣ Setup Profile\nFunding Needs', fillcolor=colors['start'])
    dot.node('opportunities', '3️⃣ Find Opportunities\nGrants & VCs', fillcolor=colors['action'])
    dot.node('track', '4️⃣ Track Progress\nStatus Updates', fillcolor=colors['action'])
    dot.node('ai_help', '5️⃣ Get AI Help\nDraft Proposals', fillcolor=colors['ai'])
    dot.node('submit', '6️⃣ Submit & Store\nKeep Records', fillcolor=colors['action'])
    dot.node('invite', '7️⃣ Invite Funders\nShare Progress', fillcolor=colors['end'])
    dot.node('success', '8️⃣ Get Funding\nSuccess!', fillcolor=colors['end'])
    
    # Flow connections
    dot.edge('signup', 'profile', 'Next')
    dot.edge('profile', 'opportunities', 'Next')
    dot.edge('opportunities', 'track', 'Next')
    dot.edge('track', 'ai_help', 'Next')
    dot.edge('ai_help', 'submit', 'Next')
    dot.edge('submit', 'invite', 'Next')
    dot.edge('invite', 'success', 'Next')
    
    # Feedback loops
    dot.edge('track', 'opportunities', 'Find More', style='dashed', color='gray')
    dot.edge('submit', 'ai_help', 'Need More Help', style='dashed', color='gray')
    
    # Add title
    dot.attr(label='InclusifAI - Simple User Journey\\nHow Founders Use the Platform\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def generate_simple_timeline():
    """Generate a simple development timeline."""
    print("Generating Simple Timeline Diagram...")
    
    dot = Digraph('InclusifAI_Simple_Timeline', comment='InclusifAI Simple Timeline')
    dot.attr(rankdir='LR', size='14,6', dpi='300')
    dot.attr('node', shape='box', style='rounded,filled', fontname='Arial', fontsize='12')
    dot.attr('edge', fontname='Arial', fontsize='10')
    
    # Timeline colors
    colors = {
        'setup': '#E8F4FD',       # Light blue
        'build': '#D5E8D4',       # Light green
        'test': '#FFE6CC',        # Light orange
        'launch': '#E1D5E7'       # Light purple
    }
    
    # Timeline phases
    dot.node('week12', 'Week 1-2\n🔧 Setup\nInfrastructure', fillcolor=colors['setup'])
    dot.node('week34', 'Week 3-4\n⚙️ Backend\nAPI Development', fillcolor=colors['build'])
    dot.node('week45', 'Week 4-5\n🌐 Frontend\nUser Interface', fillcolor=colors['build'])
    dot.node('week56', 'Week 5-6\n🧪 Testing\nQuality Check', fillcolor=colors['test'])
    dot.node('week78', 'Week 7-8\n🚀 Launch\nBeta Release', fillcolor=colors['launch'])
    
    # Add milestones
    dot.node('milestone1', '✅', shape='circle', fillcolor='gold', fontsize='20')
    dot.node('milestone2', '✅', shape='circle', fillcolor='gold', fontsize='20')
    dot.node('milestone3', '✅', shape='circle', fillcolor='gold', fontsize='20')
    dot.node('milestone4', '✅', shape='circle', fillcolor='gold', fontsize='20')
    dot.node('milestone5', '🎉', shape='circle', fillcolor='lightgreen', fontsize='20')
    
    # Timeline flow
    dot.edge('week12', 'milestone1', '')
    dot.edge('milestone1', 'week34', '')
    dot.edge('week34', 'milestone2', '')
    dot.edge('milestone2', 'week45', '')
    dot.edge('week45', 'milestone3', '')
    dot.edge('milestone3', 'week56', '')
    dot.edge('week56', 'milestone4', '')
    dot.edge('milestone4', 'week78', '')
    dot.edge('week78', 'milestone5', '')
    
    # Add title
    dot.attr(label='InclusifAI - Simple Development Timeline\\n8 Weeks from Start to Beta Launch\\nGenerated: ' + datetime.now().strftime('%Y-%m-%d'))
    dot.attr(labelloc='t', fontsize='16', fontname='Arial Bold')
    
    return dot

def main():
    """Main function to generate all simple diagrams."""
    print("InclusifAI Simple Architecture Diagram Generator")
    print("===============================================")
    print("Creating easy-to-understand, high-level diagrams...\n")
    
    # Create output directory
    create_output_directory()
    
    # Generate simple diagrams
    diagrams = [
        ('simple_overview', generate_simple_overview()),
        ('simple_features', generate_simple_features()),
        ('simple_tech_stack', generate_simple_tech_stack()),
        ('simple_user_flow', generate_simple_user_flow()),
        ('simple_timeline', generate_simple_timeline())
    ]
    
    # Render and save diagrams
    for name, diagram in diagrams:
        try:
            print(f"Rendering {name}...")
            diagram.render(f'diagrams/{name}', format='png', cleanup=True)
            print(f"✅ {name}.png generated successfully")
        except Exception as e:
            print(f"❌ Error generating {name}: {str(e)}")
    
    print("\n🎉 All simple diagrams generated successfully!")
    print("📁 Check the 'diagrams/' directory for output files:")
    print("\n📊 Simple Diagrams Created:")
    print("   • simple_overview.png - What is InclusifAI?")
    print("   • simple_features.png - What does it do?")
    print("   • simple_tech_stack.png - How is it built?")
    print("   • simple_user_flow.png - How do users use it?")
    print("   • simple_timeline.png - When will it be ready?")
    
    print("\n💡 Perfect for:")
    print("   • Investor presentations")
    print("   • Team onboarding")
    print("   • Stakeholder updates")
    print("   • User documentation")
    print("   • Marketing materials")

if __name__ == "__main__":
    main()
