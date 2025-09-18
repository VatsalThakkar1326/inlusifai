# InclusifAI Architecture Diagrams

This project generates comprehensive Azure architecture diagrams for the InclusifAI platform using Graphviz.

## Overview

InclusifAI is a mission-driven platform equipping underrepresented AI founders and equity-deserving small businesses with funding access, ethics tools, and visibility. This project creates visual architecture diagrams for the Azure-based MVP.

## Features Generated

- **Azure Infrastructure Architecture**: Complete cloud architecture using Azure services
- **Development Flow Diagram**: Step-by-step development process
- **Data Flow Diagrams**: How data moves through the system
- **Component Relationships**: Detailed service interactions

## MVP Components Visualized

1. **Smart Opportunity Tracker**: Grant and VC opportunity management
2. **CRM Fundraising Log**: Meeting and interaction tracking
3. **AI Draft Assistant**: GPT-4 powered content generation
4. **Submission Vault**: Document storage and management
5. **Founder Invite Tool**: Shareable links and funder outreach

## Azure Services Used

- Azure App Service (Container deployment)
- Azure Database for PostgreSQL
- Azure Cognitive Services (OpenAI)
- Azure Blob Storage
- Azure Key Vault
- Azure Application Insights
- Azure Active Directory B2C

## Requirements

- Python 3.8+
- Graphviz
- Required Python packages (see requirements.txt)

## Usage

```bash
python generate_architecture.py
```

This will generate multiple diagram files in the `diagrams/` directory.

## Generated Diagrams

- `azure_architecture.png`: Main infrastructure architecture
- `development_flow.png`: Development process flow
- `data_flow.png`: Data movement and processing
- `component_details.png`: Detailed component relationships

## Setup

1. Install Graphviz: https://graphviz.org/download/
2. Install Python dependencies: `pip install -r requirements.txt`
3. Run the diagram generator: `python generate_architecture.py`
