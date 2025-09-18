#!/usr/bin/env python3
"""
InclusifAI Simple Diagram Viewer

A script to view the simple, high-level architecture diagrams.
"""

import os
from pathlib import Path

def view_simple_diagrams():
    """Open all simple diagrams in the default image viewer."""
    diagrams_dir = Path('diagrams')
    
    if not diagrams_dir.exists():
        print("❌ Diagrams directory not found. Please run simple_architecture.py first.")
        return
    
    simple_diagram_files = [
        'simple_overview.png',
        'simple_features.png',
        'simple_tech_stack.png',
        'simple_user_flow.png',
        'simple_timeline.png'
    ]
    
    print("🖼️  Opening Simple InclusifAI Diagrams...")
    print("=" * 45)
    
    for diagram_file in simple_diagram_files:
        diagram_path = diagrams_dir / diagram_file
        if diagram_path.exists():
            print(f"📊 Opening {diagram_file}...")
            # Open with default system image viewer
            os.startfile(str(diagram_path))
        else:
            print(f"❌ {diagram_file} not found")
    
    print("\n✅ All simple diagrams opened!")
    print("\n📋 Simple Diagram Descriptions:")
    print("=" * 45)
    
    print("🌟 simple_overview.png")
    print("    High-level view: What is InclusifAI?")
    print("    Shows the basic platform concept in 4 simple boxes")
    
    print("\n🔧 simple_features.png") 
    print("    Feature overview: What does the platform do?")
    print("    Shows the 5 core features + support systems")
    
    print("\n💻 simple_tech_stack.png")
    print("    Technology stack: How is it built?")
    print("    Shows the layers from users to cloud infrastructure")
    
    print("\n👤 simple_user_flow.png")
    print("    User journey: How do founders use the platform?")
    print("    Step-by-step process from signup to success")
    
    print("\n📅 simple_timeline.png")
    print("    Development timeline: When will it be ready?")
    print("    8-week development schedule with milestones")
    
    print("\n🎯 Best Use Cases:")
    print("=" * 45)
    print("• 📈 Investor pitch presentations")
    print("• 👥 Team onboarding sessions")
    print("• 📋 Stakeholder status updates")
    print("• 📚 User documentation")
    print("• 🎨 Marketing and promotional materials")
    print("• 💡 Concept explanations to non-technical audiences")

if __name__ == "__main__":
    view_simple_diagrams()
