import type { SecurityFramework } from '../types';

export const securityFrameworks: SecurityFramework[] = [
  {
    id: 'nist-csf',
    name: 'NIST Cybersecurity Framework',
    description: 'A policy framework of computer security guidance for organizations',
    category: 'Risk Management',
    complexity: 'intermediate',
    implementationTime: '6-12 months',
    keyComponents: ['Identify', 'Protect', 'Detect', 'Respond', 'Recover']
  },
  {
    id: 'iso-27001',
    name: 'ISO 27001',
    description: 'International standard for information security management systems',
    category: 'Compliance',
    complexity: 'advanced',
    implementationTime: '12-18 months',
    keyComponents: ['ISMS', 'Risk Assessment', 'Security Controls', 'Continuous Improvement']
  },
  {
    id: 'cobit',
    name: 'COBIT',
    description: 'Framework for governance and management of enterprise IT',
    category: 'Governance',
    complexity: 'advanced',
    implementationTime: '9-15 months',
    keyComponents: ['Governance', 'Management', 'Process', 'Resource Optimization']
  },
  {
    id: 'cis-controls',
    name: 'CIS Controls',
    description: '20 critical security controls to defend against cyber attacks',
    category: 'Technical Controls',
    complexity: 'beginner',
    implementationTime: '3-6 months',
    keyComponents: ['Asset Management', 'Access Control', 'Data Protection', 'Incident Response']
  },
  {
    id: 'pci-dss',
    name: 'PCI DSS',
    description: 'Payment Card Industry Data Security Standard',
    category: 'Compliance',
    complexity: 'intermediate',
    implementationTime: '4-8 months',
    keyComponents: ['Network Security', 'Cardholder Data', 'Vulnerability Management', 'Access Control']
  },

  {
    id: 'nist-rmf',
    name: 'NIST RMF (Risk Management Framework)',
    description: 'A structured process that integrates information security and risk management into the system development life cycle',
    category: 'Risk Management',
    complexity: 'advanced',
    implementationTime: '12-24 months',
    keyComponents: ['Categorize', 'Select', 'Implement', 'Assess', 'Authorize', 'Monitor']
  },
  {
    id: 'nist-ctf',
    name: 'NIST Cybersecurity Threat Framework (CTF)',
    description: 'A framework for categorizing and understanding cybersecurity threats in terms of threat actor tactics, techniques, and objectives',
    category: 'Threat Intelligence',
    complexity: 'intermediate',
    implementationTime: '3-6 months',
    keyComponents: ['Threat Actor Objectives', 'Tactics', 'Techniques', 'Impact Categories']
  }
  ,
  {
    id: 'incident-response-playbook',
    name: 'Incident Response Playbook',
    description: 'Structured guidance for identifying, responding to, and recovering from cyber incidents',
    category: 'Incident Response',
    complexity: 'intermediate',
    implementationTime: '1-3 months',
    keyComponents: ['Preparation', 'Identification', 'Containment', 'Eradication', 'Recovery', 'Lessons Learned']
  },
  {
    id: 'nist-ir-800-61',
    name: 'NIST SP 800-61 Rev. 2',
    description: 'Computer Security Incident Handling Guide by NIST',
    category: 'Incident Response',
    complexity: 'intermediate',
    implementationTime: '2-4 months',
    keyComponents: ['Preparation', 'Detection and Analysis', 'Containment, Eradication, and Recovery', 'Post-Incident Activity']
  },
  {
    id: 'soar-playbook',
    name: 'SOAR Playbook',
    description: 'Security Orchestration, Automation, and Response playbooks for streamlining repetitive tasks',
    category: 'Automation',
    complexity: 'advanced',
    implementationTime: '2-6 months',
    keyComponents: ['Workflow Automation', 'Alert Triage', 'Incident Enrichment', 'Response Actions']
  },
  {
    id: 'threat-hunting-framework',
    name: 'Threat Hunting Framework',
    description: 'Structured approach to proactively searching for threats in your environment',
    category: 'Threat Detection',
    complexity: 'advanced',
    implementationTime: '2-4 months',
    keyComponents: ['Hypothesis Driven', 'Data Collection', 'Analytics', 'Investigation']
  },
  {
    id: 'blue-team-playbook',
    name: 'Blue Team Playbook',
    description: 'Collection of defensive security strategies and procedures',
    category: 'Defense Operations',
    complexity: 'intermediate',
    implementationTime: '2-6 months',
    keyComponents: ['Monitoring', 'Alerting', 'Response Procedures', 'Use Cases']
  },
  {
    id: 'cti-framework',
    name: 'Cyber Threat Intelligence Framework',
    description: 'Framework to collect, analyze, and share threat intelligence',
    category: 'Threat Intelligence',
    complexity: 'intermediate',
    implementationTime: '3-6 months',
    keyComponents: ['Collection', 'Analysis', 'Dissemination', 'Feedback']
  },
  {
    id: 'soc-maturity-model',
    name: 'SOC Maturity Model',
    description: 'Model for evaluating and improving Security Operations Center capabilities',
    category: 'Operations',
    complexity: 'advanced',
    implementationTime: '3-9 months',
    keyComponents: ['Visibility', 'Detection', 'Response', 'Automation', 'Metrics']
  },
  {
    id: 'detection-engineering-framework',
    name: 'Detection Engineering Framework',
    description: 'A framework to systematically develop and maintain detection logic and telemetry',
    category: 'Detection & Monitoring',
    complexity: 'advanced',
    implementationTime: '3-6 months',
    keyComponents: ['Telemetry Mapping', 'Rule Development', 'Testing', 'Maintenance']
  }
];

export const querySuggestions = [
  'How to implement NIST Cybersecurity Framework?',
  'Best practices for incident response planning',
  'ISO 27001 certification requirements',
  'Zero trust architecture implementation',
  'SIEM deployment best practices',
  'Vulnerability management program setup',
  'Cloud security framework comparison',
  'Threat hunting methodology'
];