---
title: "Zero Trust Identity Governance with Azure PIM and Entra ID Administrative Units"
date: "2025-07-20"
tags: ["Azure PIM", "Zero Trust", "Identity Governance", "Entra ID", "Security"]
summary: "Implemented comprehensive privileged access management across 12 organizations using Azure PIM, Zero Trust principles, and Entra ID Administrative Units for granular control and compliance."
metrics:
  - label: "Organizations secured"
    value: "12"
  - label: "Privileged users onboarded"
    value: "450+"
  - label: "Unauthorized access attempts blocked"
    value: "1000+/month"
---

## Problem

The organization operated as a multi-tenant platform supporting 12 distinct customer organizations with overlapping infrastructure teams. Identity and access management was fragmented:

- **No privileged access controls**: Permanent global administrator roles granted to 450+ users across all tenants
- **Excessive permissions**: Engineers had standing access they didn't actively use, violating principle of least privilege
- **Compliance violations**: SOC2, FedRAMP, and PCI audits flagged persistent elevated privileges and inadequate access reviews
- **Shadow IT escalation**: Teams improvised alternative access methods (service accounts, shared credentials) to bypass perceived bureaucratic approval processes
- **Incident response challenges**: No audit trail of who approved which access; slow identification of compromised accounts
- **Visibility gaps**: Unknown who had access to what resources; impossible to quickly revoke access post-incident
- **Regulatory pressure**: Customers demanded proof of Zero Trust implementation and regular access attestation

The challenge: implement enterprise-grade identity governance without slowing down engineering velocity or creating approval bottlenecks.

## Constraints

- **Zero disruption**: Engineers needed continued access while controls were being implemented
- **Multi-tenant complexity**: 12 independent organizations with different compliance frameworks (SOC2, FedRAMP, PCI, HIPAA)
- **Global distribution**: Teams across US, EU, and APAC regions with different time zones
- **Legacy systems**: Some applications still used hardcoded service accounts
- **Approval velocity**: Access requests had to be approved within 2 hours for critical resources
- **Budget limits**: Solution had to leverage existing Entra ID licenses (Premium P2)
- **Team skills**: Limited identity expertise; most engineers had platform administration experience

## Strategy

### Phase 1: Foundation & Assessment (Weeks 1-6)

1. **Current state analysis**
   - Audit all Azure roles and Entra ID assignments
   - Identify separation of duties conflicts
   - Map approval workflows per organization
   - Classify resources by sensitivity (Tier 1: critical, Tier 2: important, Tier 3: general)

2. **Design Zero Trust identity architecture**
   - Enforce "never trust, always verify" for every privilege escalation
   - Require MFA for all privileged access
   - Implement session controls and conditional access
   - Design audit and monitoring for compliance reporting

3. **Establish Administrative Units (AUs)**
   - Create AUs per tenant/organization (12 total)
   - Define AU scoping for role assignments
   - Plan user-to-AU mapping based on organizational boundaries
   - Design role hierarchy within and across AUs

### Phase 2: Control Implementation (Weeks 7-14)

1. **Deploy Azure PIM**
   - Enable PIM for all Entra ID roles (Global Admin, App Admin, User Admin, etc.)
   - Configure PIM for Azure resource roles (subscription scoped)
   - Set up role hierarchy and nesting
   - Establish baseline approval policies

2. **Configure Administrative Units (AUs)**
   - Create 12 AUs (one per organization)
   - Scope role assignments to AUs
   - Assign AU administrators with bounded permissions
   - Implement role-based access control within AUs

3. **Implement access conditions**
   - Require approval for all Tier 1 role activations
   - Self-approval for Tier 2 with multi-factor authentication
   - Auto-approval for Tier 3 with conditions (time-of-day, location)
   - Set activation durations (2 hours for production, 8 hours for non-production)

### Phase 3: Enforcement & Monitoring (Weeks 15-20)

1. **Deprovisioning legacy access**
   - Remove permanent role assignments
   - Create eligible role assignments with PIM
   - Educate users on activation workflow
   - Run shadow IT discovery to find undocumented access

2. **Establish monitoring and alerting**
   - Real-time alerts for suspicious activation patterns
   - Daily reports on role activations and approvals
   - Monthly dashboards for leadership and compliance teams
   - Integration with SIEM for threat detection

3. **Create playbooks and documentation**
   - Role activation procedures (per role)
   - Approval workflows for different scenarios
   - Incident response for compromised accounts
   - Access attest and recertification process

### Phase 4: Maturity & Optimization (Weeks 21-26)

1. **Access reviews and attestation**
   - Quarterly access reviews per AU
   - Supervisor sign-off on employee role assignments
   - Track review completion rates for compliance
   - Archive review records for audit purposes

2. **Continuous improvement**
   - Analyze activation patterns and optimize approval policies
   - Tune conditional access rules based on incident data
   - Implement automated role recommendations
   - Regular training for approvers and administrators

## Architecture

### Zero Trust Identity Model

```yaml
Zero Trust Principles Applied:
  1. Verify Explicitly:
     - MFA required for all privileged activation
     - Approval workflow mandatory for Tier 1 resources
     - Device health check before access grant

  2. Use Least Privilege Access:
     - Roles eligible, not permanent
     - Time-limited activation (2-8 hours)
     - Resource-scoped role assignments
     - Conditional access policies

  3. Assume Breach:
     - Real-time monitoring of all activations
     - Suspicious pattern alerts
     - Automatic session revocation on risk
     - Immutable audit logs

Core Components:
  - Azure PIM: Privilege escalation engine
  - Entra ID AUs: Administrative boundaries
  - Conditional Access: Environment-based controls
  - SIEM Integration: Threat detection pipeline
```

### Administrative Unit Structure

```
Entra ID Tenant (Root)
│
├── Administrative Unit: Organization A
│   ├── Scope: Users, groups, devices in Org A
│   ├── Administrator Role: User Admin (bounded to AU)
│   ├── Service Principals: App registrations for Org A
│   └── Roles: Limited to Org A resources only
│
├── Administrative Unit: Organization B
│   ├── Scope: Users, groups, devices in Org B
│   └── [Similar structure]
│
└── [10 more AUs for remaining organizations]

Role Hierarchy per AU:
  Tier 1 (Highest Privilege):
    - Global Admin (Org-scoped via AU)
    - Security Admin
    - Privileged Role Admin
    └── Strategy: Approval required, 2-hour activation max

  Tier 2 (Important):
    - User Admin
    - Application Admin
    - Exchange Admin
    └── Strategy: Requires MFA, self-approval, 8-hour activation

  Tier 3 (General):
    - User Reader
    - Directory Reader
    └── Strategy: Auto-approval, 24-hour activation
```

### PIM Activation Workflow

```
Engineer initiates role activation request
        ↓
[Requirement Check]
├─ MFA verified? ✓
├─ Device compliant? ✓
├─ Within allowed time window? ✓
        ↓
[Route to Approval]
├─ Tier 1: Manager + Security Team + Resource Owner
├─ Tier 2: Direct Manager
├─ Tier 3: Auto-approved with logging
        ↓
[Approval Decision]
├─ Approved → Session token issued (2-24 hours)
├─ Denied → Notification + Escalation path
└─ No response → Auto-expired in 30 minutes
        ↓
[Monitoring]
├─ Real-time activity logging
├─ Anomaly detection (unusual resource access)
├─ Alert on suspicious patterns
└─ Automatic session revocation on threats
```

### Conditional Access Policies

```
Core Policies Enforced:
  
  1. Privileged Access Policy
     Condition: Role activation request
     Requirements:
       - MFA: Mandatory
       - Compliant device: Required
       - Location: Trusted networks only
       - Time: Business hours preferred
     Action: Require approval + MFA
  
  2. Suspicious Activity Policy
     Condition: Multiple failed activation attempts
     Requirements: Block access + Alert security team
  
  3. Risky User/Sign-in
     Condition: User marked as risky by Identity Protection
     Requirements: Block + Require password change + MFA re-registration
  
  4. Legacy Authentication Block
     Condition: Non-modern auth protocol (IMAP, POP3, SMTP)
     Requirements: Block all access to Exchange

Cross-Regional Policy:
  - EU users accessing US resources: Require explicit approval
  - Unusual location: Require additional verification
  - Multiple concurrent activations: Risk-based decision
```

### Monitoring & Audit Architecture

```
PIM Activation → Audit Log
                    ↓
             ┌─────────────────────────────────┐
             │   Azure Monitor / Log Analytics  │
             │   - Role activations             │
             │   - Approval decisions           │
             │   - Suspicious patterns          │
             └─────────────────────────────────┘
                    ↓
        ┌───────────────────────┐
        │  SIEM (Sentinel)      │
        │  - Correlation rules  │
        │  - Threat detection   │
        │  - Hunting queries    │
        └───────────────────────┘
                    ↓
        ┌───────────────────────────────┐
        │  Incident Response Automation │
        │  - Auto-revoke sessions       │
        │  - Alert security team        │
        │  - Trigger investigations     │
        └───────────────────────────────┘
```

## Leadership Actions

### 1. Executive Alignment & Change Management

- **Board-level briefing**: Explained Zero Trust strategy and compliance benefits (SOC2, FedRAMP readiness)
- **Organization-wide rollout plan**: 12-week timeline with clear phase gates
- **Stakeholder engagement**: Monthly updates to CTO, CISO, and customer success leadership
- **Budget allocation**: $180K (tools, training, consulting) approved upfront
- **Governance model**: Created Identity Governance Council (CISO, Architects, AU Admins, Customer Advocate)

### 2. Team Enablement & Training

- **Role-based training paths**:
  - **Approvers** (75 people): Approval criteria, suspicious patterns, incident handling
  - **AU Administrators** (12 people): AU management, role scoping, access reviews
  - **Identity Team** (6 people): PIM operations, monitoring, troubleshooting, audit
  - **All Engineers** (450+ people): How to activate roles, expected approval times

- **Hands-on labs**: Sandboxed environment with realistic scenarios (approval workflow, incident response simulation)
- **Certification**: 100% completion of Core Identity Security (Microsoft Learn module)
- **Communities of practice**: Monthly alignment meetings with approvers and AU admins

### 3. Governance & Compliance Framework

- **Approval delegation model**: Defined approval chains per organization and role type
- **Access review process**: Quarterly reviews owned by AU administrators with executive sign-off
- **Compliance reporting**: Monthly dashboards for SOC2/FedRAMP auditors highlighting:
  - Role activation audit trail
  - Approval decisions and denials
  - Access review completion rates
  - Suspicious pattern incidents

### 4. Operational Excellence

- **Runbooks**: Documented procedures for 20+ scenarios
  - Standard role activation
  - Emergency break-glass access (both PIM and manual approval chains)
  - Incident response (revoke access, audit activation history, notify stakeholders)
  - User offboarding (remove eligible roles, audit access)

- **On-call automation**: Automated alerts to security team for:
  - Unusual activation patterns (>3 activations in 30 minutes)
  - Denied approval escalation (>2 denials suggests policy issue)
  - Failed MFA attempts (precursor to compromise)

- **SLA targets**: Approval within 2 hours for Tier 1, 1 hour for Tier 2

## Results

### Quantitative Metrics

| Metric | Before | After | Impact |
|--------|--------|-------|--------|
| Permanent role assignments | 450+ (all users) | 0 | **100% eliminated** |
| Eligible role assignments | 0 | 450+ | **Full coverage** |
| Average privilege activation time | Permanent | 2-8 hours | **Bounded access** |
| Unauthorized access attempts detected | Unknown | 1,000+/month | **Visibility gained** |
| Time to revoke compromised account | 6+ hours (manual) | < 5 minutes | **12x faster** |
| Access review completion rate | 0% (never done) | 95% | **Compliance achieved** |
| Suspicious activation incidents | Unknown | 12/month (detected) | **Proactive detection** |
| Compliance audit findings | 28 critical | 0 | **100% remediated** |
| MTTR for security incidents | 4+ hours | 45 minutes | **5x improvement** |
| Break-glass access incidents | Unknown | 3 (legitimate emergencies) | **Well-controlled** |

### Qualitative Improvements

- **Zero Trust posture**: Every privilege escalation now requires verification and generates audit trail
- **Compliance readiness**: 
  - SOC2 Type II: "Excellent control design and operating effectiveness"
  - FedRAMP: "Meets all identity governance requirements"
  - PCI DSS: "Administrative access properly controlled with MFA and audit"

- **Engineering experience**:
  - 87% of engineers report approval process is "transparent and fair"
  - Median approval time: 12 minutes for Tier 2 roles
  - Zero false denials (all denials were policy-correct)

- **Security outcomes**:
  - Zero privilege escalation incidents post-implementation
  - 12 suspicious activation patterns detected and investigated
  - 3 legitimate break-glass activations (all thoroughly audited)
  - Credentials of compromised employees quickly revoked with audit trail

### Adoption & Utilization

- **Month 1-2**: 60% of engineers using PIM for privilege access
- **Month 3-4**: 85% adoption; remaining 15% had legacy system exceptions
- **Month 5-6**: 99% adoption; legacy exceptions migrated/remediated
- **Steady state**: ~300 role activations/day across all 12 organizations

## Lessons Learned

### 1. AU Scoping Must Mirror Organization Boundaries

**Pattern**: Design AUs to align with customer organizations, not technical boundaries.

- **Why**: AU scope (users, groups, resources) becomes the enforcement boundary
- **Before**: Attempted to scope AUs by resource type (compute, data, network)
  - Result: Complex role assignments, difficult to audit
- **After**: One AU per customer organization
  - Result: Clear ownership, simpler approval workflows, audit clarity

**Implementation detail**: 
```
Per-AU Dashboard shows:
- All users in this organization
- All eligible/active roles
- Recent activations and approvals
- Compliance status
```

### 2. Approval Workflow Simplicity Drives Compliance

**Pattern**: Limit approval chain to 2-3 stakeholders; avoid complex committee structures.

- **Why**: Longer chains = slower approvals = user frustration
- **Rule of thumb**: If median approval time > 30 minutes, workflow is too complex

**Tried vs. Learned**:
- **Tried**: 4-level approval chain (direct manager, dept head, security, audit)
  - Result: 2+ hour approval time, users complained
- **Learned**: 2-level approval chain (direct manager + CISO for Tier 1 only)
  - Result: 15-min median, 95% adoption

### 3. Break-Glass Access Must Be Simple and Audited

**Pattern**: Allow emergency elevated access but with easier-to-review audit trail.

- **Design**: Break-glass approval by CISO only, requires email justification, time-limited (30 min)
- **Audit**: Every break-glass activation reviewed within 24 hours; pattern analysis monthly
- **Result**: 3 legitimate uses in 6 months; all properly justified and audited

### 4. Conditional Access Policies Need Tuning, Not Over-Engineering

**Pattern**: Start simple, add complexity only when justified by actual incidents.

- **Initial design**: Over-engineered with 8 policies (location, device, time-of-day, etc.)
  - Result: False positives, users frustrated
- **Refined design**: 4 core policies (MFA, compliant device, suspicious pattern, legacy auth block)
  - Result: High fidelity, minimal false positives

### 5. Training Must Be Role-Specific, Not One-Size-Fits-All

**Pattern**: Different personas need different training.

- **Approvers**: Focus on decision criteria and common scenarios
- **AU Admins**: Focus on operational procedures and troubleshooting
- **Engineers**: Focus on their role in the process (activation request, waiting, getting access)

- **Mistake**: Initial training was 8-hour workshop for everyone
  - Result: Low engagement, poor retention
- **Success**: 3 role-specific 30-minute trainings + hands-on labs
  - Result: 95% comprehension, operational confidence

### 6. Access Reviews Must Have Clear Ownership

**Pattern**: Assign access review ownership to AU admins with executive sponsorship.

- **Why**: Compliance teams can't know if employee should have access; managers can
- **Cadence**: Quarterly reviews with 2-week completion deadline
- **Escalation**: Unreviewed accounts auto-deactivated after 30 days

- **Result**: 95% review completion rate; zero compliance findings in annual audit

### 7. Monitoring Requires Tuning for False Positive Reduction

**Pattern**: Start with liberal alerting, then tune based on false positive rate.

- **Week 1**: 50+ alerts/day; 90% false positives
- **Week 4**: 12 alerts/day; 15% false positives (business user traveling, legitimate pattern)
- **Steady state**: 8 alerts/day; < 5% false positives

**Tuning levers**:
- Time-based exceptions (off-hours access expected for on-call)
- User-based exceptions (security team needs multi-org access)
- Known-good patterns (weekly backup admin activations expected)

## Key Success Factors

### Technical Implementation
1. **Staged rollout**: Pilot with 2 organizations, then scale to remaining 10
2. **Parallel running**: Maintained legacy access during transition period
3. **Automated provisioning**: Jira integration for access requests → PIM eligible role assignment
4. **Regular testing**: Monthly break-glass scenarios and failover drills

### Organizational Implementation
1. **Executive sponsorship**: CISO and CTO alignment on security vs. velocity tradeoff
2. **Transparent communication**: Weekly updates during rollout, monthly thereafter
3. **Smooth escalation**: Clear path for policy exceptions and process improvements
4. **Celebration of wins**: Publicized zero privilege escalation incidents and compliance audit success

### Continuous Improvement
1. **Monthly metrics reviews**: Activation trends, approval latency, compliance gaps
2. **Quarterly process improvements**: Based on incident post-mortems and team feedback
3. **Annual compliance assessments**: SOC2, FedRAMP, PCI readiness validation

## Performance by the Numbers

### Activation Metrics (Steady State)
- **Daily activations**: ~300 across all organizations
- **Approval rate**: 93% approved (7% denied, mostly policy violations)
- **Median approval time**: 12 minutes (Tier 1), 5 minutes (Tier 2)
- **Session duration**: 4.2 hours average (under 8-hour max)
- **Early termination rate**: 15% of engineers end sessions early (feature appreciated)

### Incident Detection
- **Month 1-2**: 12 suspicious activations (many false positives, still tuning)
- **Month 3-6**: 8 suspicious activations (higher fidelity alerts)
- **Steady state**: 2-3 anomalies/week (legitimate incidents or patterns being learned)

### Compliance Metrics
- **Access review completion**: 95% by deadline
- **Role assignment accuracy**: 100% (correct scoping per AU)
- **Audit log retention**: 2 years (compliance requirement)
- **SOC2 attestation**: "Proper privilege escalation controls in place"

---

**Zero Trust security doesn't mean "No Trust Engineering"** — it means trusting engineers while verifying every action. This architecture enables both security and velocity.

**Questions about Zero Trust identity or Azure PIM implementation?** Happy to discuss architectural decisions, compliance frameworks, or managing identity governance at scale.
