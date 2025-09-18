#!/usr/bin/env python3
"""
InclusifAI Architecture Diagram Viewer

A simple script to view the generated architecture diagrams.
"""

import os
import webbrowser
from pathlib import Path

def view_diagrams():
    """Open all generated diagrams in the default image viewer."""
    diagrams_dir = Path('diagrams')
    
    if not diagrams_dir.exists():
        print("❌ Diagrams directory not found. Please run generate_architecture.py first.")
        return
    
    diagram_files = [
        'azure_architecture.png',
        'development_flow.png', 
        'data_flow.png',
        'component_details.png'
    ]
    
    print("🖼️  Opening InclusifAI Architecture Diagrams...")
    print("=" * 50)
    
    for diagram_file in diagram_files:
        diagram_path = diagrams_dir / diagram_file
        if diagram_path.exists():
            print(f"📊 Opening {diagram_file}...")
            # Open with default system image viewer
            os.startfile(str(diagram_path))
        else:
            print(f"❌ {diagram_file} not found")
    
    print("\n✅ All available diagrams opened!")
    print("\n📋 Diagram Descriptions:")
    print("=" * 50)
    print("🏗️  azure_architecture.png")
    print("    Complete Azure cloud infrastructure showing all services")
    print("    needed for the InclusifAI MVP including App Service,")
    print("    databases, AI services, and security components.")
    
    print("\n⚡ development_flow.png") 
    print("    8-week development timeline with phases, milestones,")
    print("    and task dependencies for building the MVP.")
    
    print("\n🔄 data_flow.png")
    print("    How data moves through the system from user inputs")
    print("    through processing layers to storage and outputs.")
    
    print("\n🔧 component_details.png")
    print("    Detailed view of the 5 main features and their")
    print("    component relationships, APIs, and services.")
    
    print("\n💡 Usage Tips:")
    print("=" * 50)
    print("• Use azure_architecture.png for infrastructure planning")
    print("• Follow development_flow.png for sprint planning")
    print("• Reference data_flow.png for database design")
    print("• Use component_details.png during development")

if __name__ == "__main__":
    view_diagrams()
