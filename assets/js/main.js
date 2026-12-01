(function () {
'use strict';

/* =========================================================================
   MODULE: config (ASSETS, FEATURES, CONTENT)
========================================================================= */
const ASSETS = {
  images: {
    hero: 'assets/images/img-01-hero.jpg',
    serverRoom: 'assets/images/img-02-server-room.jpg',
    commandCenter: 'assets/images/img-03-command-center.jpg',
    network: 'assets/images/img-04-network.jpg',
    security: 'assets/images/img-05-security.jpg',
    cloud: 'assets/images/img-06-cloud.jpg',
    team: 'assets/images/img-07-team.jpg',
    contact: 'assets/images/img-08-contact.jpg'
  },
  videos: {
    intro: 'assets/videos/vid-01-intro.mp4',
    walking: 'assets/videos/vid-02-walking.mp4',
    network: 'assets/videos/vid-03-network.mp4',
    dashboard: 'assets/videos/vid-04-dashboard.mp4',
    closing: 'assets/videos/vid-05-closing.mp4'
  }
};

const FEATURES = {
  particles: true,
  sound: true,
  cursor: true,
  palette: true,
  statusWidget: false,
  preloader: true,
  shaders: true
};

const CONTENT = {
  contactInfo: {
    email: 'm4mohammadkhalid@gmail.com',
    phone: '+918595403030',
    phoneHref: 'tel:+918595403030',
    whatsappHref: 'https://wa.me/918595403030',
    linkedin: 'https://www.linkedin.com/in/khaliditengineer/',
    location: 'Delhi, India'
  },
  en: {
    navContact: 'Contact',
    navMenu: 'Menu',
    statusOnline: 'ALL SYSTEMS ONLINE',
    demoLabel: 'DEMO TELEMETRY • SAMPLE DATA',
    scrollHint: 'SCROLL TO INITIALIZE',
    heroRole: 'Senior IT Executive & Web Developer',
    tagline: 'I keep enterprise IT operations online, secure, and build web platforms that scale.',
    ch01Label: '01 / COMMAND INITIALIZATION',
    ch02Label: '02 / OPERATOR PROFILE',
    ch03Label: '03 / INFRASTRUCTURE',
    ch04Label: '04 / CAPABILITIES',
    ch05Label: '05 / NETWORK & SKILLS',
    ch06Label: '06 / COMMAND CENTER',
    ch07Label: '07 / SECURITY & CASE STUDIES',
    ch08Label: '08 / JOURNEY, TEAM & CONTACT',
    aboutLead: 'Eight years of leading enterprise IT operations, resilient networks, cybersecurity, and full-stack web development.',
    aboutBody: 'From bare-metal racks, Active Directory, and IT asset & vendor governance to hybrid Azure clusters, Zero-Trust security, and responsive web applications, I manage end-to-end IT operations where reliability feels effortless to 1,500+ users and 10,000+ resolved tickets stay invisible to the business.',
    statYears: 'Years Experience',
    statUptime: 'Core Uptime',
    statUsers: 'Users Supported',
    statServers: 'Servers Managed',
    currRoleLbl: 'CURRENT ROLE',
    currRoleVal: 'Senior IT Executive',
    currFocusLbl: 'ACTIVE FOCUS',
    currFocusVal: 'IT Ops, Security & Web Dev',
    currLocLbl: 'BASE LOCATION',
    currLocVal: 'Delhi, India',
    currAvailLbl: 'AVAILABILITY',
    currAvailVal: 'Leadership & Web Projects',
    infra1Title: 'DESIGN',
    infra1Desc: 'Fault-tolerant network topologies, dual-homed WAN, and modern web architectures built to scale.',
    infra2Title: 'DEPLOY',
    infra2Desc: 'Standardized Windows Server, Linux, M365, Azure workloads, and full-stack web portals automated from day zero.',
    infra3Title: 'DEFEND',
    infra3Desc: 'Continuous patching, segmented firewalls, IT audit compliance, and immutable recovery protecting every asset.',
    capHeadingA: 'CORE',
    capHeadingB: 'SYSTEMS',
    skillsHeadingA: 'OPERATIONAL',
    skillsHeadingB: 'TELEMETRY',
    ccHeadingA: 'NOC',
    ccHeadingB: 'OBSERVABILITY',
    ccBadge: 'LIVE MONITORING • SAMPLE TELEMETRY',
    sampleMetricsNote: '* Dashboard metrics and live sparklines represent sample operational benchmarks (editable in CONTENT).',
    secBadge: 'ZERO-TRUST PERIMETER ACTIVE',
    secHeadingA: 'DEFENSE IN',
    secHeadingB: 'DEPTH',
    journeyHeadingA: 'CAREER',
    journeyHeadingB: 'TIMELINE',
    leadTag: 'ITSM, VENDOR & TEAM LEADERSHIP',
    leadHeading: 'Leading calm, accountable IT teams & vendor delivery under pressure.',
    leadBody: 'Mentoring service desk and systems engineers through clear runbooks, IT asset governance, blameless post-mortems, and measurable SLA ownership.',
    contactEyebrow: 'DIRECT CHANNEL • DELHI, INDIA',
    contactHeadline: 'LET’S BUILD RESILIENT IT & WEB SYSTEMS.',
    contactSub: 'Available for Senior IT Executive leadership, enterprise IT infrastructure, cybersecurity modernization, and full-stack web development.',
    btnEmail: 'Email',
    btnPhone: 'Phone',
    btnCV: 'Download CV',
    formName: 'Name',
    formEmail: 'Email',
    formMsg: 'Message',
    formSubmit: 'Transmit Message',
    footerCopy: '© 2026 MD Khalid — Senior IT Executive & Web Developer • Delhi, India. All rights reserved.',
    backToTop: 'BACK TO TOP',
    chapters: [
      { id: '#ch-hero', num: '01', name: 'Initialization', img: 'hero' },
      { id: '#ch-about', num: '02', name: 'Operator Profile', img: 'hero' },
      { id: '#ch-infrastructure', num: '03', name: 'Infrastructure', img: 'serverRoom' },
      { id: '#ch-capabilities', num: '04', name: 'Capabilities', img: 'cloud' },
      { id: '#ch-skills', num: '05', name: 'Network & Skills', img: 'network' },
      { id: '#ch-command', num: '06', name: 'Command Center', img: 'commandCenter' },
      { id: '#ch-security', num: '07', name: 'Security & Cases', img: 'security' },
      { id: '#ch-contact', num: '08', name: 'Journey & Contact', img: 'contact' }
    ],
    capabilities: [
      {
        title: 'Servers & Virtualization',
        desc: 'High-availability Windows Server & Linux clusters engineered on VMware ESXi and Hyper-V.',
        img: 'cloud',
        tags: ['Windows Server', 'Linux', 'VMware', 'Hyper-V'],
        svg: '<rect x="5" y="6" width="26" height="8" rx="2" class="draw-path"/><rect x="5" y="18" width="26" height="8" rx="2" class="draw-path"/><circle cx="10" cy="10" r="1"/><circle cx="10" cy="22" r="1"/>'
      },
      {
        title: 'Networking & Perimeter',
        desc: 'Segmented LAN/WAN topologies, resilient IPSec tunnels, VLANs, and next-gen firewall orchestration.',
        img: 'network',
        tags: ['LAN / WAN', 'VPN', 'Firewall', 'BGP / VLAN'],
        svg: '<circle cx="18" cy="8" r="3" class="draw-path"/><circle cx="8" cy="26" r="3" class="draw-path"/><circle cx="28" cy="26" r="3" class="draw-path"/><path d="M18 11v6m0 0l-8 6m8-6l8 6" class="draw-path"/>'
      },
      {
        title: 'Cybersecurity & Compliance',
        desc: 'Automated patch pipelines, Active Directory GPO baselines, EDR, IT audits, and least-privilege access.',
        img: 'security',
        tags: ['Zero-Trust', 'Patching', 'AD / GPO', 'EDR / Audits'],
        svg: '<path d="M18 4L7 8v9c0 7.5 4.8 13.6 11 15 6.2-1.4 11-7.5 11-15V8L18 4z" class="draw-path"/><path d="M13 18l3.5 3.5L24 14" class="draw-path"/>'
      },
      {
        title: 'Cloud & Microsoft 365',
        desc: 'Hybrid Entra ID synchronization, Exchange Online governance, Conditional Access, Intune MDM, and Azure VMs.',
        img: 'cloud',
        tags: ['Microsoft 365', 'Azure', 'Entra ID', 'Intune MDM'],
        svg: '<path d="M10 26h17a5 5 0 0 0 .8-9.9A7 7 0 0 0 14 14a5.5 5.5 0 0 0-4 12z" class="draw-path"/>'
      },
      {
        title: 'Monitoring & Observability',
        desc: 'Proactive alerting with Zabbix, PRTG, and Nagios catching infrastructure and web anomalies early.',
        img: 'commandCenter',
        tags: ['Zabbix', 'PRTG', 'Nagios', 'SNMP'],
        svg: '<path d="M4 22h6l4-10 5 14 4-8 3 4h6" class="draw-path"/>'
      },
      {
        title: 'ITSM, Assets & Automation',
        desc: 'ITIL service desk leadership, IT asset & vendor lifecycle management, plus PowerShell, Bash & Python automation.',
        img: 'serverRoom',
        tags: ['ITSM / SLA', 'Asset Mgmt', 'Vendor Ops', 'PowerShell'],
        svg: '<path d="M9 11l6 6-6 6M19 23h8" class="draw-path"/><rect x="4" y="5" width="28" height="26" rx="4" class="draw-path"/>'
      },
      {
        title: 'Full-Stack Web Development',
        desc: 'Responsive company websites, internal IT portals, REST APIs, and custom operational dashboards.',
        img: 'network',
        tags: ['HTML / CSS / JS', 'React / Node', 'PHP / SQL', 'REST APIs'],
        svg: '<path d="M13 12l-6 6 6 6M23 12l6 6-6 6M20 9l-4 18" class="draw-path"/>'
      }
    ],
    rings: [
      { label: 'IT Infra & Servers', pct: 95 },
      { label: 'Networking & Firewall', pct: 92 },
      { label: 'Cybersecurity & Audits', pct: 90 },
      { label: 'Web Development', pct: 88 },
      { label: 'Cloud & M365', pct: 86 },
      { label: 'ITSM & Automation', pct: 85 }
    ],
    skillsList: [
      'Windows Server & Linux', 'Active Directory & Group Policy', 'VMware / Hyper-V Virtualization',
      'Microsoft 365, Azure & Intune', 'LAN / WAN / VPN / Firewall', 'Cybersecurity & Patch Management',
      'Backup, DR & IT Audit Compliance', 'ITSM, Asset & Vendor Management', 'Monitoring (Zabbix / PRTG / Nagios)',
      'HTML5 / CSS3 / Tailwind', 'JavaScript / React / Node.js', 'PHP / MySQL / REST APIs',
      'PowerShell / Bash / Python Automation'
    ],
    kpis: [
      { label: 'INFRASTRUCTURE UPTIME', value: 99.9, suffix: '%', decimals: 1, points: [99.4, 99.6, 99.8, 99.7, 99.9, 99.9, 99.9] },
      { label: 'INCIDENTS RESOLVED', value: 10000, suffix: '+', decimals: 0, points: [8100, 8450, 8900, 9200, 9550, 9820, 10000] },
      { label: 'AVG RESPONSE TIME', value: 3.8, prefix: '< ', suffix: ' min', decimals: 1, points: [7.2, 6.4, 5.5, 4.9, 4.3, 4.0, 3.8] },
      { label: 'THREATS BLOCKED / MO', value: 1420, suffix: '', decimals: 0, points: [980, 1120, 1040, 1290, 1340, 1390, 1420] }
    ],
    pillars: [
      { title: 'Patch Management', desc: 'Staged ring deployments ensuring critical CVEs close within 48 hours.' },
      { title: 'Zero-Trust Access', desc: 'MFA, Conditional Access, Intune MDM, and strict RBAC across servers and apps.' },
      { title: 'Backup & DR', desc: '3-2-1 immutable backups with quarterly bare-metal and web database recovery drills.' },
      { title: 'Compliance & Governance', desc: 'Auditable GPO baselines, IT asset tracking, SIEM log retention, and vendor SLAs.' }
    ],
    caseStudies: [
      {
        tag: 'CASE 01 // VIRTUALIZATION & CLOUD',
        title: 'Hybrid Cloud & M365 Migration',
        metric: '42% Lower TCO',
        summary: 'Consolidated aging physical hosts into redundant virtualization & Azure.',
        problem: 'Fragmented single-point-of-failure servers caused unplanned maintenance windows and rising hardware costs.',
        action: 'Architected a dual-node VMware/Hyper-V cluster integrated with Microsoft 365 & Entra ID hybrid identity and zero-downtime cutover.',
        result: 'Achieved 99.9% availability, 42% infrastructure cost reduction, and sub-15-minute VM recovery.'
      },
      {
        tag: 'CASE 02 // OBSERVABILITY & SLA',
        title: 'Enterprise Monitoring Rollout',
        metric: '64% Faster MTTR',
        summary: 'Unified Zabbix, PRTG, and Nagios telemetry across 120+ servers.',
        problem: 'Reactive ticket discovery meant users noticed outages before operations received actionable diagnostics.',
        action: 'Deployed centralized Zabbix/PRTG thresholds, SNMP traps, and automated PowerShell self-healing scripts for critical services.',
        result: 'Cut Mean Time to Resolution by 64% and prevented recurring storage and certificate expirations.'
      },
      {
        tag: 'CASE 03 // CYBERSECURITY & AUDITS',
        title: 'Security Hardening & Framework',
        metric: '0 Breaches',
        summary: 'Company-wide Zero-Trust identity, GPO hardening, and backup resilience.',
        problem: 'Remote workforce expansion increased phishing exposure, inconsistent patching, and lateral-movement risk.',
        action: 'Enforced MFA, Conditional Access, Intune MDM, automated patch rings, segmented VPN zones, and immutable off-site backups.',
        result: '100% endpoint compliance across 1,500+ users and verified disaster-recovery readiness.'
      },
      {
        tag: 'CASE 04 // WEB DEVELOPMENT & AUTOMATION',
        title: 'IT Asset & Self-Service Web Portal',
        metric: '3x Faster Onboarding',
        summary: 'Built a full-stack web portal unifying IT asset inventory, tickets, and onboarding.',
        problem: 'Manual spreadsheets and email-based IT approvals slowed laptop provisioning, license audits, and employee onboarding.',
        action: 'Developed a responsive web application (HTML/CSS/JS, Node/PHP & SQL REST APIs) connected to Active Directory and ITSM workflows.',
        result: 'Cut employee IT onboarding time by 3x and achieved 100% real-time hardware & software license visibility.'
      }
    ],
    timeline: [
      { year: '2016', role: 'IT Support Executive', desc: 'Frontline hardware, OS, endpoint support, and IT asset lifecycle operations.' },
      { year: '2018', role: 'IT Executive (Network & Systems)', desc: 'Managed core Windows/Linux servers, Active Directory, VPNs, firewall rules, and web hosting.' },
      { year: '2021', role: 'IT Operations & Web Systems Lead', desc: 'Led VMware/Hyper-V consolidation, Microsoft 365/Azure adoption, and internal web portals.' },
      { year: '2023', role: 'Senior IT Executive', desc: 'Leading enterprise IT operations, vendor/asset governance, ITSM SLAs, 120+ servers, and web platforms.' },
      { year: '2025', role: 'IT Security, Web & Automation Architect', desc: 'Driving Zero-Trust security, company-wide observability, and modern web engineering.' }
    ],
    leadStats: [
      { val: '12+', label: 'Engineers Mentored' },
      { val: '99.4%', label: 'ITSM SLA Met' },
      { val: '45+', label: 'Ops & Security Drills' }
    ]
  },
  hi: {
    navContact: 'संपर्क',
    navMenu: 'मेनू',
    statusOnline: 'सभी सिस्टम ऑनलाइन',
    demoLabel: 'डेमो टेलीमेट्री • सैंपल डेटा',
    scrollHint: 'शुरू करने के लिए स्क्रॉल करें',
    heroRole: 'सीनियर आईटी एग्जीक्यूटिव और वेब डेवलपर',
    tagline: 'Main enterprise IT operations ko online, surakshit rakhta hoon aur scalable web platforms build karta hoon.',
    ch01Label: '01 / कमांड इनिशियलाइज़ेशन',
    ch02Label: '02 / ऑपरेटर प्रोफ़ाइल',
    ch03Label: '03 / इन्फ्रास्ट्रक्चर',
    ch04Label: '04 / क्षमताएं',
    ch05Label: '05 / नेटवर्क और कौशल',
    ch06Label: '06 / कमांड सेंटर',
    ch07Label: '07 / सुरक्षा और केस स्टडी',
    ch08Label: '08 / सफ़र, टीम और संपर्क',
    aboutLead: '8 वर्षों से एंटरप्राइज आईटी ऑपरेशंस, मज़बूत नेटवर्क, साइबर सुरक्षा और वेब डेवलपमेंट का नेतृत्व।',
    aboutBody: 'बरे-मेटल सर्वर, Active Directory और IT एसेट व वेंडर प्रबंधन से लेकर हाइब्रिड Azure क्लस्टर, ज़ीरो-ट्रस्ट सुरक्षा और रिस्पॉन्सिव वेब एप्लिकेशन तक — 1,500+ यूज़र्स और 10,000+ हल किए गए टिकट्स के साथ निर्बाध संचालन।',
    statYears: 'वर्षों का अनुभव',
    statUptime: 'कोर अपटाइम',
    statUsers: 'यूज़र्स सपोर्टेड',
    statServers: 'सर्वर मैनेज्ड',
    currRoleLbl: 'वर्तमान भूमिका',
    currRoleVal: 'Senior IT Executive',
    currFocusLbl: 'मुख्य फ़ोकस',
    currFocusVal: 'IT Ops, Security व Web Dev',
    currLocLbl: 'स्थान',
    currLocVal: 'Delhi, India',
    currAvailLbl: 'उपलब्धता',
    currAvailVal: 'लीडरशिप व वेब प्रोजेक्ट्स',
    infra1Title: 'डिज़ाइन',
    infra1Desc: 'फ़ॉल्ट-टॉलरेंट नेटवर्क टोपोलॉजी, रीडंडेंट फेलओवर और स्केलेबल वेब आर्किटेक्चर।',
    infra2Title: 'डिप्लॉय',
    infra2Desc: 'Windows Server, Linux, M365, Azure और फुल-स्टैक वेब पोर्टल का ऑटोमेटेड डिप्लॉयमेंट।',
    infra3Title: 'डिफ़ेंड',
    infra3Desc: 'निरंतर पैचिंग, फ़ायरवॉल सेगमेंटेशन, IT ऑडिट कम्प्लायंस और इम्यूटेबल बैकअप सुरक्षा।',
    capHeadingA: 'कोर',
    capHeadingB: 'सिस्टम्स',
    skillsHeadingA: 'ऑपरेशनल',
    skillsHeadingB: 'टेलीमेट्री',
    ccHeadingA: 'NOC',
    ccHeadingB: 'मॉनिटरिंग',
    ccBadge: 'लाइव मॉनिटरिंग • सैंपल डेटा',
    sampleMetricsNote: '* डैशबोर्ड मेट्रिक्स और स्पार्कलाइन सैंपल डेटा दर्शाते हैं (CONTENT से संपादित करें)।',
    secBadge: 'ज़ीरो-ट्रस्ट पेरिमीटर सक्रिय',
    secHeadingA: 'गहन',
    secHeadingB: 'सुरक्षा',
    journeyHeadingA: 'करियर',
    journeyHeadingB: 'टाइमलाइन',
    leadTag: 'ITSM, वेंडर और टीम लीडरशिप',
    leadHeading: 'दबाव में भी शांत और ज़िम्मेदार आईटी टीम व वेंडर डिलीवरी का नेतृत्व।',
    leadBody: 'स्पष्ट रनबुक्स, IT एसेट गवर्नेंस, पोस्ट-मॉर्टम और SLA ओनरशिप के साथ आईटी टीम को सशक्त बनाना।',
    contactEyebrow: 'सीधा संपर्क • दिल्ली, भारत',
    contactHeadline: 'आइए मज़बूत IT और वेब सिस्टम बनाएं।',
    contactSub: 'Senior IT Executive लीडरशिप, एंटरप्राइज इन्फ्रास्ट्रक्चर, साइबर सुरक्षा और वेब डेवलपमेंट के लिए संपर्क करें।',
    btnEmail: 'ईमेल',
    btnPhone: 'फ़ोन',
    btnCV: 'CV डाउनलोड',
    formName: 'नाम',
    formEmail: 'ईमेल',
    formMsg: 'संदेश',
    formSubmit: 'संदेश भेजें',
    footerCopy: '© 2026 MD Khalid — Senior IT Executive & Web Developer • Delhi, India. सर्वाधिकार सुरक्षित।',
    backToTop: 'ऊपर जाएं',
    chapters: [
      { id: '#ch-hero', num: '01', name: 'प्रारंभ', img: 'hero' },
      { id: '#ch-about', num: '02', name: 'प्रोफ़ाइल', img: 'hero' },
      { id: '#ch-infrastructure', num: '03', name: 'इन्फ्रास्ट्रक्चर', img: 'serverRoom' },
      { id: '#ch-capabilities', num: '04', name: 'क्षमताएं', img: 'cloud' },
      { id: '#ch-skills', num: '05', name: 'नेटवर्क व कौशल', img: 'network' },
      { id: '#ch-command', num: '06', name: 'कमांड सेंटर', img: 'commandCenter' },
      { id: '#ch-security', num: '07', name: 'सुरक्षा व केस', img: 'security' },
      { id: '#ch-contact', num: '08', name: 'सफ़र व संपर्क', img: 'contact' }
    ],
    capabilities: [
      {
        title: 'सर्वर और वर्चुअलाइज़ेशन',
        desc: 'VMware ESXi और Hyper-V पर उच्च-उपलब्धता वाले Windows Server व Linux क्लस्टर।',
        img: 'cloud',
        tags: ['Windows Server', 'Linux', 'VMware', 'Hyper-V'],
        svg: '<rect x="5" y="6" width="26" height="8" rx="2" class="draw-path"/><rect x="5" y="18" width="26" height="8" rx="2" class="draw-path"/><circle cx="10" cy="10" r="1"/><circle cx="10" cy="22" r="1"/>'
      },
      {
        title: 'नेटवर्किंग और फ़ायरवॉल',
        desc: 'सुरक्षित LAN/WAN टोपोलॉजी, IPSec VPN और नेक्स्ट-जेन फ़ायरवॉल प्रबंधन।',
        img: 'network',
        tags: ['LAN / WAN', 'VPN', 'Firewall', 'VLAN'],
        svg: '<circle cx="18" cy="8" r="3" class="draw-path"/><circle cx="8" cy="26" r="3" class="draw-path"/><circle cx="28" cy="26" r="3" class="draw-path"/><path d="M18 11v6m0 0l-8 6m8-6l8 6" class="draw-path"/>'
      },
      {
        title: 'साइबर सुरक्षा व कम्प्लायंस',
        desc: 'ऑटोमेटेड पैचिंग, Active Directory GPO, EDR, IT ऑडिट और ज़ीरो-ट्रस्ट एक्सेस नियंत्रण।',
        img: 'security',
        tags: ['Zero-Trust', 'Patching', 'AD / GPO', 'EDR / Audits'],
        svg: '<path d="M18 4L7 8v9c0 7.5 4.8 13.6 11 15 6.2-1.4 11-7.5 11-15V8L18 4z" class="draw-path"/><path d="M13 18l3.5 3.5L24 14" class="draw-path"/>'
      },
      {
        title: 'क्लाउड और Microsoft 365',
        desc: 'हाइब्रिड Entra ID, Exchange Online गवर्नेंस, Intune MDM और Azure वर्चुअल इंफ्रास्ट्रक्चर।',
        img: 'cloud',
        tags: ['Microsoft 365', 'Azure', 'Entra ID', 'Intune MDM'],
        svg: '<path d="M10 26h17a5 5 0 0 0 .8-9.9A7 7 0 0 0 14 14a5.5 5.5 0 0 0-4 12z" class="draw-path"/>'
      },
      {
        title: 'मॉनिटरिंग व ऑब्ज़र्वेबिलिटी',
        desc: 'Zabbix, PRTG और Nagios के माध्यम से रीयल-टाइम अलर्टिंग और अपटाइम ट्रैकिंग।',
        img: 'commandCenter',
        tags: ['Zabbix', 'PRTG', 'Nagios', 'SNMP'],
        svg: '<path d="M4 22h6l4-10 5 14 4-8 3 4h6" class="draw-path"/>'
      },
      {
        title: 'ITSM, एसेट और ऑटोमेशन',
        desc: 'ITIL हेल्पडेस्क नेतृत्व, IT एसेट व वेंडर प्रबंधन, तथा PowerShell, Bash व Python ऑटोमेशन।',
        img: 'serverRoom',
        tags: ['ITSM / SLA', 'Asset Mgmt', 'Vendor Ops', 'PowerShell'],
        svg: '<path d="M9 11l6 6-6 6M19 23h8" class="draw-path"/><rect x="4" y="5" width="28" height="26" rx="4" class="draw-path"/>'
      },
      {
        title: 'फुल-स्टैक वेब डेवलपमेंट',
        desc: 'रिस्पॉन्सिव कंपनी वेबसाइट्स, आंतरिक IT पोर्टल, REST API और कस्टम डैशबोर्ड का निर्माण।',
        img: 'network',
        tags: ['HTML / CSS / JS', 'React / Node', 'PHP / SQL', 'REST APIs'],
        svg: '<path d="M13 12l-6 6 6 6M23 12l6 6-6 6M20 9l-4 18" class="draw-path"/>'
      }
    ],
    rings: [
      { label: 'IT Infra & Servers', pct: 95 },
      { label: 'Networking & Firewall', pct: 92 },
      { label: 'Cybersecurity & Audits', pct: 90 },
      { label: 'Web Development', pct: 88 },
      { label: 'Cloud & M365', pct: 86 },
      { label: 'ITSM & Automation', pct: 85 }
    ],
    skillsList: [
      'Windows Server & Linux', 'Active Directory & Group Policy', 'VMware / Hyper-V Virtualization',
      'Microsoft 365, Azure & Intune', 'LAN / WAN / VPN / Firewall', 'Cybersecurity & Patch Management',
      'Backup, DR & IT Audit Compliance', 'ITSM, Asset & Vendor Management', 'Monitoring (Zabbix / PRTG / Nagios)',
      'HTML5 / CSS3 / Tailwind', 'JavaScript / React / Node.js', 'PHP / MySQL / REST APIs',
      'PowerShell / Bash / Python Automation'
    ],
    kpis: [
      { label: 'इन्फ्रास्ट्रक्चर अपटाइम', value: 99.9, suffix: '%', decimals: 1, points: [99.4, 99.6, 99.8, 99.7, 99.9, 99.9, 99.9] },
      { label: 'हल किए गए टिकट', value: 10000, suffix: '+', decimals: 0, points: [8100, 8450, 8900, 9200, 9550, 9820, 10000] },
      { label: 'औसत प्रतिक्रिया समय', value: 3.8, prefix: '< ', suffix: ' min', decimals: 1, points: [7.2, 6.4, 5.5, 4.9, 4.3, 4.0, 3.8] },
      { label: 'खतरे रोके गए / माह', value: 1420, suffix: '', decimals: 0, points: [980, 1120, 1040, 1290, 1340, 1390, 1420] }
    ],
    pillars: [
      { title: 'पैच प्रबंधन', desc: '48 घंटों में क्रिटिकल CVE पैच करने की स्टेज्ड पाइपलाइन।' },
      { title: 'ज़ीरो-ट्रस्ट एक्सेस', desc: 'MFA, Conditional Access, Intune MDM और सख्त RBAC नीतियां।' },
      { title: 'बैकअप व DR', desc: '3-2-1 इम्यूटेबल बैकअप और त्रैमासिक रिकवरी ड्रिल्स।' },
      { title: 'कम्प्लायंस व गवर्नेंस', desc: 'ऑडिटेबल GPO बेसलाइन, IT एसेट ट्रैकिंग, SIEM लॉगिंग और वेंडर SLA।' }
    ],
    caseStudies: [
      {
        tag: 'केस 01 // वर्चुअलाइज़ेशन व क्लाउड',
        title: 'हाइब्रिड क्लाउड व M365 माइग्रेशन',
        metric: '42% कम लागत',
        summary: 'पुराने सर्वरों को VMware/Hyper-V क्लस्टर और Azure में माइग्रेट किया।',
        problem: 'बिखरे हुए सिंगल-पॉइंट-ऑफ़-फेल्योर सर्वर रखरखाव और लागत बढ़ा रहे थे।',
        action: 'Microsoft 365 और Entra ID हाइब्रिड आइडेंटिटी के साथ रीडंडेंट क्लस्टर डिज़ाइन किया।',
        result: '99.9% उपलब्धता, 42% लागत बचत और 15 मिनट से कम में रिकवरी हासिल हुई।'
      },
      {
        tag: 'केस 02 // मॉनिटरिंग व SLA',
        title: 'एंटरप्राइज मॉनिटरिंग रोलआउट',
        metric: '64% तेज़ MTTR',
        summary: '120+ सर्वरों पर Zabbix, PRTG और Nagios टेलीमेट्री लागू की।',
        problem: 'समस्याओं का पता यूज़र्स के टिकट बनाने के बाद ही चलता था।',
        action: 'केंद्रीकृत अलर्टिंग और PowerShell ऑटो-हीलिंग स्क्रिप्ट्स लागू कीं।',
        result: 'MTTR में 64% की कमी और बार-बार होने वाली रुकावटें समाप्त हुईं।'
      },
      {
        tag: 'केस 03 // साइबर सुरक्षा व ऑडिट',
        title: 'सिक्योरिटी हार्डनिंग फ्रेमवर्क',
        metric: '0 सुरक्षा उल्लंघन',
        summary: 'कंपनी-व्यापी ज़ीरो-ट्रस्ट आइडेंटिटी और बैकअप सुरक्षा लागू की।',
        problem: 'रिमोट वर्क से फ़िशिंग और अनियंत्रित पैचिंग का जोखिम बढ़ा था।',
        action: 'MFA, Intune MDM, ऑटोमेटेड पैच रिंग्स, सेगमेंटेड VPN और ऑफ़-साइट बैकअप लागू किए।',
        result: '1,500+ यूज़र्स पर 100% एंडपॉइंट अनुपालन प्राप्त हुआ।'
      },
      {
        tag: 'केस 04 // वेब डेवलपमेंट व ऑटोमेशन',
        title: 'IT एसेट व सेल्फ़-सर्विस वेब पोर्टल',
        metric: '3x तेज़ ऑनबोर्डिंग',
        summary: 'IT एसेट इन्वेंट्री, टिकटिंग और ऑनबोर्डिंग के लिए फुल-स्टैक वेब पोर्टल बनाया।',
        problem: 'मैन्युअल स्प्रेडशीट और ईमेल अप्रूवल से लैपटॉप व लाइसेंस प्रबंधन धीमा था।',
        action: 'Active Directory और ITSM वर्कफ़्लो से जुड़ा HTML/CSS/JS, Node/PHP व SQL आधारित वेब ऐप विकसित किया।',
        result: 'कर्मचारी IT ऑनबोर्डिंग 3 गुना तेज़ हुई और 100% रीयल-टाइम एसेट विज़िबिलिटी मिली।'
      }
    ],
    timeline: [
      { year: '2016', role: 'IT Support Executive', desc: 'एंटरप्राइज हार्डवेयर, OS, एंडपॉइंट सपोर्ट और IT एसेट संचालन की शुरुआत।' },
      { year: '2018', role: 'IT Executive (Network & Systems)', desc: 'Windows/Linux सर्वर, Active Directory, VPN, फ़ायरवॉल और वेब होस्टिंग प्रबंधन।' },
      { year: '2021', role: 'IT Operations & Web Systems Lead', desc: 'VMware/Hyper-V, Microsoft 365 / Azure माइग्रेशन और आंतरिक वेब पोर्टल्स का नेतृत्व।' },
      { year: '2023', role: 'Senior IT Executive', desc: 'IT ऑपरेशंस, वेंडर/एसेट गवर्नेंस, ITSM SLA, 120+ सर्वर और वेब प्लेटफॉर्म्स का नेतृत्व।' },
      { year: '2025', role: 'IT Security, Web & Automation Architect', desc: 'ज़ीरो-ट्रस्ट सुरक्षा, कंपनी-व्यापी मॉनिटरिंग और आधुनिक वेब इंजीनियरिंग।' }
    ],
    leadStats: [
      { val: '12+', label: 'इंजीनियर्स प्रशिक्षित' },
      { val: '99.4%', label: 'ITSM SLA पूर्ण' },
      { val: '45+', label: 'सुरक्षा प्रशिक्षण सत्र' }
    ]
  }
};

/* =========================================================================
   MODULE: utils (storage, splitText fallback, scramble, toast, focus trap)
========================================================================= */
const storage = {
  get(store, key, fallback = null) {
    try {
      const val = store.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  },
  set(store, key, val) {
    try { store.setItem(key, val); } catch { /* noop */ }
  }
};

function showToast(msg) {
  const el = document.getElementById('toast-msg');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

// Zero-dependency SplitText compatible with GSAP 3.12.5 (no paid Club plugin 404)
class SplitTextLite {
  constructor(el, { type = 'chars' } = {}) {
    this.el = el;
    this.originalHTML = el.innerHTML;
    this.chars = [];
    this.lines = [];
    if (type === 'chars') this.splitChars();
    if (type === 'lines') this.splitLines();
  }
  splitChars() {
    const text = this.el.textContent.trim();
    this.el.textContent = '';
    for (const ch of text) {
      const span = document.createElement('span');
      span.className = 'split-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      this.el.appendChild(span);
      this.chars.push(span);
    }
  }
  splitLines() {
    const text = this.el.textContent.trim();
    const words = text.split(/\s+/);
    this.el.textContent = '';
    const wordSpans = words.map((w, idx) => {
      const s = document.createElement('span');
      s.textContent = w + (idx < words.length - 1 ? ' ' : '');
      this.el.appendChild(s);
      return s;
    });
    const rows = [];
    let currentTop = null;
    let currentRow = [];
    for (const s of wordSpans) {
      const top = Math.round(s.getBoundingClientRect().top);
      if (currentTop === null || Math.abs(top - currentTop) <= 4) {
        currentTop = top;
        currentRow.push(s.textContent);
      } else {
        rows.push(currentRow.join(''));
        currentTop = top;
        currentRow = [s.textContent];
      }
    }
    if (currentRow.length) rows.push(currentRow.join(''));
    this.el.textContent = '';
    rows.forEach((lineText) => {
      const mask = document.createElement('span');
      mask.className = 'split-line-mask';
      const inner = document.createElement('span');
      inner.className = 'split-line-inner';
      inner.textContent = lineText.trim();
      mask.appendChild(inner);
      this.el.appendChild(mask);
      this.lines.push(inner);
    });
  }
  revert() {
    this.el.innerHTML = this.originalHTML;
  }
}

function scrambleText(el, nextText, duration = 420) {
  if (liteMode.active) {
    el.textContent = nextText;
    return;
  }
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';
  const start = performance.now();
  const fromLen = el.textContent.length;
  const toLen = nextText.length;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const len = Math.round(fromLen + (toLen - fromLen) * p);
    let out = '';
    for (let i = 0; i < len; i++) {
      if (i < Math.floor(p * toLen)) {
        out += nextText[i];
      } else {
        out += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = nextText;
  };
  requestAnimationFrame(tick);
}

function trapFocus(container) {
  const focusable = container.querySelectorAll('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return () => {};
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const onKey = (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  container.addEventListener('keydown', onKey);
  return () => container.removeEventListener('keydown', onKey);
}

/* =========================================================================
   MODULE: lite-mode
========================================================================= */
const liteMode = {
  active: false,
  detect() {
    const params = new URLSearchParams(window.location.search);
    const forced = params.get('lite') === '1' || storage.get(localStorage, 'khalid_lite') === '1';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData === true;
    let hasWebGL = false;
    try {
      const testCanvas = document.createElement('canvas');
      hasWebGL = !!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }
    this.active = Boolean(forced || reduced || saveData || !hasWebGL);
    document.body.classList.toggle('is-lite', this.active);
    return this.active;
  },
  toggle() {
    const next = !this.active;
    storage.set(localStorage, 'khalid_lite', next ? '1' : '0');
    window.location.reload();
  }
};

/* =========================================================================
   MODULE: media hydration & error-free dark gradient fallback
========================================================================= */
function initMediaFallbacks() {
  document.querySelectorAll('video source[data-src]').forEach((src) => {
    const key = src.getAttribute('data-src');
    if (ASSETS.videos[key]) src.setAttribute('src', ASSETS.videos[key]);
  });

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.media-frame')?.classList.add('is-broken');
    }, { once: true });
  });

  document.querySelectorAll('video').forEach((vid) => {
    const source = vid.querySelector('source');
    const markBroken = () => vid.closest('.media-frame')?.classList.add('is-broken');
    vid.addEventListener('error', markBroken, { once: true });
    if (source) source.addEventListener('error', markBroken, { once: true });
    if (!liteMode.active) vid.load();
  });

  if (!liteMode.active && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('video.lazy-video').forEach((v) => io.observe(v));
  }
}

/* =========================================================================
   MODULE: preloader
========================================================================= */
function runPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return Promise.resolve();
  const alreadyBooted = storage.get(sessionStorage, 'khalid_booted') === '1';
  if (!FEATURES.preloader || alreadyBooted || liteMode.active) {
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
    return Promise.resolve();
  }

  const bar = document.getElementById('preloader-bar');
  const pctEl = document.getElementById('preloader-pct');
  const statusEl = document.getElementById('preloader-status');
  const lines = [...preloader.querySelectorAll('.preloader-line')];
  let progress = 0;

  const setProg = (val) => {
    progress = Math.max(progress, Math.min(100, Math.round(val)));
    bar.style.width = `${progress}%`;
    pctEl.textContent = String(progress).padStart(3, '0') + '%';
    const stepIdx = progress < 30 ? 0 : progress < 65 ? 1 : progress < 95 ? 2 : 3;
    lines.forEach((ln, i) => {
      ln.classList.toggle('is-active', i <= stepIdx);
      ln.classList.toggle('is-ok', i < stepIdx || progress === 100);
    });
    if (progress === 100) statusEl.textContent = 'ONLINE';
  };

  const heroImg = new Image();
  let imgLoaded = false;
  heroImg.onload = heroImg.onerror = () => { imgLoaded = true; };
  heroImg.src = ASSETS.images.hero;

  return new Promise((resolve) => {
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const base = Math.min(82, (elapsed / 900) * 82);
      const bonus = (imgLoaded ? 10 : 0) + (document.readyState === 'complete' ? 8 : 0);
      setProg(base + bonus);
      if ((progress >= 100 && elapsed > 850) || elapsed > 2200) {
        setProg(100);
        storage.set(sessionStorage, 'khalid_booted', '1');
        setTimeout(() => {
          if (window.gsap) {
            window.gsap.to(preloader, {
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.75,
              ease: 'expo.inOut',
              onComplete: () => {
                preloader.classList.add('is-done');
                preloader.setAttribute('aria-hidden', 'true');
                resolve();
              }
            });
          } else {
            preloader.classList.add('is-done');
            resolve();
          }
        }, 220);
      } else {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  });
}

/* =========================================================================
   MODULE: i18n (EN / HI dynamic rendering + text scramble)
========================================================================= */
let currentLang = storage.get(localStorage, 'khalid_lang', 'en');
if (currentLang !== 'en' && currentLang !== 'hi') currentLang = 'en';
let skillsRevealed = false;
let capsRevealed = false;

function renderCapabilities(langData) {
  const track = document.getElementById('cap-track');
  if (!track) return;
  track.innerHTML = langData.capabilities.map((cap, idx) => `
    <article class="glass-card cap-card" data-cap-idx="${idx}">
      <div class="cap-card-glare" aria-hidden="true"></div>
      <div class="cap-top-row">
        <svg class="cap-icon" viewBox="0 0 36 36" aria-hidden="true">${cap.svg}</svg>
        <span class="cap-num">0${idx + 1}</span>
      </div>
      <div class="cap-media media-frame rim-light">
        <img src="${ASSETS.images[cap.img]}" alt="${cap.title}" decoding="async">
      </div>
      <h3>${cap.title}</h3>
      <p>${cap.desc}</p>
      <div class="chip-row">
        ${cap.tags.map((t) => `<span class="chip">${t}</span>`).join('')}
      </div>
    </article>
  `).join('');

  if (liteMode.active || capsRevealed) {
    track.querySelectorAll('.cap-icon .draw-path').forEach((p) => { p.style.strokeDashoffset = '0'; });
  }

  track.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.closest('.media-frame')?.classList.add('is-broken'), { once: true });
  });

  if (!liteMode.active) {
    track.querySelectorAll('.cap-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--gx', `${x * 100}%`);
        card.style.setProperty('--gy', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
}

function renderSkills(langData) {
  const ringsGrid = document.getElementById('skill-rings-grid');
  if (ringsGrid) {
    ringsGrid.innerHTML = langData.rings.map((r) => {
      const offset = (liteMode.active || skillsRevealed) ? (264 - (264 * r.pct) / 100) : 264;
      return `
      <div class="glass-card ring-card">
        <div class="ring-svg-wrap">
          <svg class="ring-svg" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="ring-track" cx="50" cy="50" r="42"></circle>
            <circle class="ring-fill" cx="50" cy="50" r="42" data-pct="${r.pct}" style="stroke-dashoffset: ${offset};"></circle>
          </svg>
          <span class="ring-val">${r.pct}%</span>
        </div>
        <div class="ring-label">${r.label}</div>
      </div>`;
    }).join('');
  }
  const matrix = document.getElementById('skills-matrix');
  if (matrix) {
    matrix.innerHTML = langData.skillsList.map((s) => `<span class="skill-pill">${s}</span>`).join('');
  }
}

function drawSparkline(canvas, points, color = '#F25C05') {
  const ctx = canvas.getContext('2d');
  if (!ctx || !points.length) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 220;
  const h = canvas.clientHeight || 34;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  ctx.beginPath();
  points.forEach((pt, idx) => {
    const x = (idx / (points.length - 1)) * (w - 4) + 2;
    const y = h - 4 - ((pt - min) / span) * (h - 8);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.75;
  ctx.stroke();
}

function renderKPIs(langData) {
  const grid = document.getElementById('kpi-grid');
  if (!grid) return;
  grid.innerHTML = langData.kpis.map((k, idx) => `
    <article class="glass-card kpi-card">
      <div class="kpi-top">
        <span>${k.label}</span>
        <span class="pulse-dot" aria-hidden="true"></span>
      </div>
      <div class="kpi-value" data-kpi-idx="${idx}" data-target="${k.value}" data-decimals="${k.decimals}" data-prefix="${k.prefix || ''}" data-suffix="${k.suffix || ''}">
        ${(k.prefix || '') + k.value.toLocaleString() + (k.suffix || '')}
      </div>
      <canvas class="kpi-spark" data-spark-idx="${idx}" aria-hidden="true"></canvas>
    </article>
  `).join('');

  grid.querySelectorAll('.kpi-spark').forEach((canvas) => {
    const idx = Number(canvas.dataset.sparkIdx);
    drawSparkline(canvas, langData.kpis[idx].points);
  });
}

function renderSecurityAndCases(langData) {
  const pillars = document.getElementById('security-pillars');
  if (pillars) {
    pillars.innerHTML = langData.pillars.map((p) => `
      <article class="glass-card pillar-card">
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </article>
    `).join('');
  }
  const cases = document.getElementById('cases-grid');
  if (cases) {
    const caseImgs = ['cloud', 'commandCenter', 'security', 'network'];
    cases.innerHTML = langData.caseStudies.map((c, idx) => `
      <button type="button" class="glass-card case-card" data-case-idx="${idx}" data-cursor="view" data-follow-img="${ASSETS.images[caseImgs[idx] || 'security']}" data-follow-label="${c.title}">
        <span class="case-tag">${c.tag}</span>
        <h4>${c.title}</h4>
        <div class="case-metric">${c.metric}</div>
        <p class="case-par">${c.summary}</p>
        <span class="case-cta">INSPECT CASE STUDY →</span>
      </button>
    `).join('');
  }
}

function renderTimelineAndTeam(langData) {
  const list = document.getElementById('timeline-list');
  if (list) {
    const tlImgs = ['hero', 'network', 'cloud', 'team', 'security'];
    list.innerHTML = langData.timeline.map((item, idx) => `
      <div class="timeline-item">
        <div class="glass-card timeline-card" data-follow-img="${ASSETS.images[tlImgs[idx] || 'hero']}" data-follow-label="${item.year} • ${item.role}">
          <div class="timeline-year">${item.year}</div>
          <h3 style="font-family: var(--font-display); font-size: 1.25rem; margin-bottom: 6px;">${item.role}</h3>
          <p style="color: var(--muted); font-size: 0.9375rem;">${item.desc}</p>
        </div>
        <div class="timeline-node" aria-hidden="true"></div>
      </div>
    `).join('');
  }

  const leadStats = document.getElementById('lead-stats-row');
  if (leadStats) {
    leadStats.innerHTML = langData.leadStats.map((s) => `
      <div class="glass-card lead-stat">
        <strong>${s.val}</strong>
        <span>${s.label}</span>
      </div>
    `).join('');
  }
}

function renderNavAndDots(langData) {
  const dots = document.getElementById('chapter-dots');
  if (dots) {
    dots.innerHTML = langData.chapters.map((ch, idx) => `
      <button type="button" class="chapter-dot-btn ${idx === 0 ? 'is-active' : ''}" data-scroll-to="${ch.id}" data-ch-num="${ch.num}" aria-label="Jump to ${ch.num} ${ch.name}">
        <span class="chapter-dot-label">${ch.num} / ${ch.name}</span>
      </button>
    `).join('');
  }

  const navList = document.getElementById('nav-links-list');
  if (navList) {
    navList.innerHTML = langData.chapters.map((ch) => `
      <li>
        <a href="${ch.id}" class="nav-overlay-link" data-scroll-to="${ch.id}" data-preview-img="${ch.img}" data-preview-label="${ch.num} / ${ch.name.toUpperCase()}">
          <span>${ch.num}</span> ${ch.name}
        </a>
      </li>
    `).join('');
  }
}

function decorateContactHeadline() {
  const h = document.getElementById('contact-giant');
  if (!h || h.classList.contains('sim-term-heading')) return;
  const words = h.textContent.trim().split(' ');
  h.innerHTML = words.map((w) =>
    `<span style="display:inline-block; white-space:nowrap;">${[...w].map((c) => `<span class="hover-char">${c}</span>`).join('')}</span>`
  ).join(' ');
}

function applyLanguage(lang, animate = false) {
  currentLang = lang;
  storage.set(localStorage, 'khalid_lang', lang);
  document.documentElement.lang = lang;
  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.textContent = lang.toUpperCase();

  const dict = CONTENT[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (animate && !el.closest('#ch-hero')) {
      scrambleText(el, dict[key]);
    } else {
      el.textContent = dict[key];
    }
  });

  renderCapabilities(dict);
  renderSkills(dict);
  renderKPIs(dict);
  renderSecurityAndCases(dict);
  renderTimelineAndTeam(dict);
  renderNavAndDots(dict);
  decorateContactHeadline();

  if (liteMode.active) {
    setTimeout(() => initLiteScrollReveals(), 60);
  } else if (window.ScrollTrigger) {
    setTimeout(() => {
      if (typeof window.__runSimTerminated === 'function') window.__runSimTerminated();
      if (typeof window.__refreshTextReveals === 'function') window.__refreshTextReveals(true);
      else if (typeof window.__refreshHeadingReveals === 'function') window.__refreshHeadingReveals();
      window.ScrollTrigger.refresh();
    }, animate ? 680 : 80);
  }
}

/* =========================================================================
   MODULE: scroll (Lenis + GSAP ScrollTrigger sync + anchor routing)
========================================================================= */
let lenisInstance = null;

function scrollToTarget(target) {
  if (target === '#top') {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: liteMode.active ? 'auto' : 'smooth' });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  } else {
    el.scrollIntoView({ behavior: liteMode.active ? 'auto' : 'smooth' });
  }
}

function initScrollSystem() {
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (window.Flip) window.gsap.registerPlugin(window.Flip);
  }

  if (!liteMode.active && window.Lenis) {
    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (window.ScrollTrigger) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.getElementById('site-header');
  const updateGlobalScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
    document.documentElement.style.setProperty('--scroll-p', pct.toFixed(4));
  };
  window.addEventListener('scroll', updateGlobalScroll, { passive: true });
  updateGlobalScroll();

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-scroll-to]');
    if (!trigger) return;
    e.preventDefault();
    const dest = trigger.getAttribute('data-scroll-to');
    closeMenuOverlay();
    scrollToTarget(dest);
  });

  // Chapter HUD observer (IntersectionObserver fallback for Lite Mode; ScrollTrigger handles full bidirectional tracking)
  const setActiveChapter = (num) => {
    const hudNum = document.getElementById('hud-chapter-num');
    if (hudNum) hudNum.textContent = num;
    document.querySelectorAll('.chapter-dot-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ch-num') === num);
    });
  };

  const chapters = document.querySelectorAll('section[data-chapter]');
  if ((liteMode.active || !window.ScrollTrigger) && 'IntersectionObserver' in window) {
    const chObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveChapter(entry.target.getAttribute('data-chapter'));
      });
    }, { threshold: 0.25 });
    chapters.forEach((s) => chObserver.observe(s));
  } else if (window.ScrollTrigger) {
    chapters.forEach((s) => {
      const num = s.getAttribute('data-chapter');
      window.ScrollTrigger.create({
        trigger: s,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActiveChapter(num),
        onEnterBack: () => setActiveChapter(num)
      });
    });
  }
}

/* =========================================================================
   MODULE: webgl (Single WebGL Context: Hero Particles + About & Security Shaders)
========================================================================= */
const webglController = {
  heroProgress: 0,
  scrollVelocity: 0,
  hoverAbout: 0,
  init() {
    if (liteMode.active || (!FEATURES.particles && !FEATURES.shaders) || typeof window.THREE === 'undefined') return;
    const THREE = window.THREE;
    const canvas = document.getElementById('webgl-stage');
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      liteMode.active = true;
      document.body.classList.add('is-lite');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setScissorTest(true);

    // Visibility tracking so render loop pauses when off-screen
    const visible = { hero: true, about: false, security: false };
    const heroEl = document.getElementById('ch-hero');
    const aboutBox = document.getElementById('about-portrait-box');
    const secBox = document.getElementById('security-shader-box');

    // 1. HERO PARTICLES & NETWORK LINES
    const isLightDevice = window.innerWidth < 820 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const count = FEATURES.particles ? (isLightDevice ? 800 : 3000) : 0;

    const heroScene = new THREE.Scene();
    const heroCam = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    heroCam.position.z = 11;

    let ptsGeometry, basePos, targetPos, currPos, ptsMaterial, lineGeo, linePos, lineMat;
    const hubCount = Math.min(90, Math.floor(count / 12));

    if (count > 0) {
      ptsGeometry = new THREE.BufferGeometry();
      basePos = new Float32Array(count * 3);
      targetPos = new Float32Array(count * 3);
      currPos = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        basePos[i3] = (Math.random() - 0.5) * 18;
        basePos[i3 + 1] = (Math.random() - 0.5) * 10;
        basePos[i3 + 2] = (Math.random() - 0.5) * 6;
        currPos[i3] = basePos[i3];
        currPos[i3 + 1] = basePos[i3 + 1];
        currPos[i3 + 2] = basePos[i3 + 2];

        // Target silhouette: Cyber Shield outline + "IT" core
        if (i < count * 0.6) {
          const t = (i / (count * 0.6)) * Math.PI * 2;
          const shieldX = Math.sin(t) * 2.6 * (1 - 0.15 * Math.max(0, -Math.cos(t)));
          const shieldY = Math.cos(t) * 3.0 - (Math.cos(t) < 0 ? Math.abs(Math.sin(t)) * 0.7 : 0);
          targetPos[i3] = shieldX + (Math.random() - 0.5) * 0.18;
          targetPos[i3 + 1] = shieldY + (Math.random() - 0.5) * 0.18;
          targetPos[i3 + 2] = (Math.random() - 0.5) * 0.3;
        } else if (i < count * 0.78) {
          // Letter "I"
          targetPos[i3] = -0.85 + (Math.random() - 0.5) * 0.28;
          targetPos[i3 + 1] = (Math.random() - 0.5) * 2.2;
          targetPos[i3 + 2] = 0.2;
        } else {
          // Letter "T"
          const isBar = i % 2 === 0;
          targetPos[i3] = isBar ? 0.55 + (Math.random() - 0.5) * 1.4 : 0.55 + (Math.random() - 0.5) * 0.26;
          targetPos[i3 + 1] = isBar ? 0.95 + (Math.random() - 0.5) * 0.24 : (Math.random() - 0.5) * 2.1;
          targetPos[i3 + 2] = 0.2;
        }

        colors[i3] = 0.92 + Math.random() * 0.08;
        colors[i3 + 1] = 0.34 + Math.random() * 0.25;
        colors[i3 + 2] = 0.02 + Math.random() * 0.08;
      }

      ptsGeometry.setAttribute('position', new THREE.BufferAttribute(currPos, 3));
      ptsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      ptsMaterial = new THREE.PointsMaterial({
        size: isLightDevice ? 0.085 : 0.06,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      heroScene.add(new THREE.Points(ptsGeometry, ptsMaterial));

      // Network connection lines between hub nodes
      const maxLines = hubCount * 3;
      lineGeo = new THREE.BufferGeometry();
      linePos = new Float32Array(maxLines * 6);
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      lineMat = new THREE.LineBasicMaterial({ color: 0xf25c05, transparent: true, opacity: 0.26 });
      heroScene.add(new THREE.LineSegments(lineGeo, lineMat));
    }

    // 2. ABOUT PORTRAIT RIPPLE SHADER + 3. SECURITY RGB-SPLIT VELOCITY SHADER
    const isFileProto = window.location.protocol === 'file:';
    const texLoader = new THREE.TextureLoader();
    const createImageShaderView = (imgPath, fragShader) => {
      if (isFileProto) return null;
      const scene = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uTex: { value: null },
        uTime: { value: 0 },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uVelocity: { value: 0 },
        uTexAspect: { value: 1 },
        uBoxAspect: { value: 1 }
      };
      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
        fragmentShader: fragShader
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
      mesh.visible = false;
      scene.add(mesh);
      texLoader.load(imgPath, (tex) => {
        tex.minFilter = THREE.LinearFilter;
        uniforms.uTex.value = tex;
        if (tex.image && tex.image.width && tex.image.height) {
          uniforms.uTexAspect.value = tex.image.width / tex.image.height;
        }
        mesh.visible = true;
      }, undefined, () => {
        mesh.visible = false;
      });
      return { scene, cam, uniforms, mesh };
    };

    const coverUVChunk = `
      vec2 coverUV(vec2 uv, float texAspect, float boxAspect) {
        vec2 s = vec2(1.0);
        if (boxAspect > texAspect) {
          s.y = texAspect / boxAspect;
        } else {
          s.x = boxAspect / texAspect;
        }
        return (uv - 0.5) * s + vec2(0.5, 0.35);
      }
    `;

    const aboutView = FEATURES.shaders && aboutBox ? createImageShaderView(ASSETS.images.hero, `
      uniform sampler2D uTex;
      uniform float uTime;
      uniform float uHover;
      uniform vec2 uMouse;
      uniform float uTexAspect;
      uniform float uBoxAspect;
      varying vec2 vUv;
      ${coverUVChunk}
      void main(){
        float dist = distance(vUv, uMouse);
        float ripple = sin(dist * 26.0 - uTime * 5.0) * exp(-dist * 4.0) * 0.025 * uHover;
        vec2 baseUv = coverUV(vUv, uTexAspect, uBoxAspect);
        vec2 uv = baseUv + normalize(vUv - uMouse + 0.0001) * ripple;
        vec4 col = texture2D(uTex, clamp(uv, 0.0, 1.0));
        gl_FragColor = vec4(col.rgb, clamp(uHover, 0.0, 1.0));
      }
    `) : null;

    const secView = FEATURES.shaders && secBox ? createImageShaderView(ASSETS.images.security, `
      uniform sampler2D uTex;
      uniform float uTime;
      uniform float uVelocity;
      uniform float uTexAspect;
      uniform float uBoxAspect;
      varying vec2 vUv;
      ${coverUVChunk}
      void main(){
        float shift = clamp(abs(uVelocity) * 0.0045, 0.0, 0.028);
        float wave = sin(vUv.y * 16.0 + uTime * 3.0) * shift * 0.45;
        vec2 baseUv = coverUV(vUv, uTexAspect, uBoxAspect);
        float r = texture2D(uTex, clamp(baseUv + vec2(shift + wave, 0.0), 0.0, 1.0)).r;
        float g = texture2D(uTex, clamp(baseUv + vec2(wave * 0.5, 0.0), 0.0, 1.0)).g;
        float b = texture2D(uTex, clamp(baseUv - vec2(shift - wave, 0.0), 0.0, 1.0)).b;
        float alpha = clamp(abs(uVelocity) * 0.25, 0.0, 0.95);
        gl_FragColor = vec4(r, g, b, alpha);
      }
    `) : null;

    const mouseNDC = new THREE.Vector2(99, 99);
    window.addEventListener('pointermove', (e) => {
      mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (aboutBox && aboutView) {
        const r = aboutBox.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          aboutView.uniforms.uMouse.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
        }
      }
    }, { passive: true });

    if (aboutBox && aboutView) {
      aboutBox.addEventListener('pointerenter', () => { this.hoverAbout = 1; });
      aboutBox.addEventListener('pointerleave', () => { this.hoverAbout = 0; });
    }

    let rafId = null;
    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.target === heroEl) visible.hero = en.isIntersecting;
          if (en.target === aboutBox) visible.about = en.isIntersecting;
          if (en.target === secBox) visible.security = en.isIntersecting;
        });
        if (visible.hero || visible.about || visible.security) startLoop();
      }, { threshold: 0.02 });

      if (heroEl) obs.observe(heroEl);
      if (aboutBox) obs.observe(aboutBox);
      if (secBox) obs.observe(secBox);
    }

    window.addEventListener('resize', () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      heroCam.aspect = window.innerWidth / window.innerHeight;
      heroCam.updateProjectionMatrix();
    });

    const renderDomBox = (view, box) => {
      if (!view || !box || !view.mesh.visible) return;
      const r = box.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.bottom < 0 || r.top > window.innerHeight) return;
      view.uniforms.uBoxAspect.value = r.width / r.height;
      const y = window.innerHeight - r.bottom;
      renderer.setViewport(r.left, y, r.width, r.height);
      renderer.setScissor(r.left, y, r.width, r.height);
      renderer.render(view.scene, view.cam);
    };

    const render = (now) => {
      if (!visible.hero && !visible.about && !visible.security) {
        rafId = null;
        return;
      }
      const t = now * 0.001;
      renderer.setScissorTest(false);
      renderer.clear();
      renderer.setScissorTest(true);

      if (visible.hero && count > 0) {
        const morph = Math.min(1, Math.max(0, (this.heroProgress - 0.08) / 0.55));
        const fadeOut = 1 - Math.min(1, Math.max(0, (this.heroProgress - 0.76) / 0.24));
        if (ptsMaterial) ptsMaterial.opacity = 0.85 * fadeOut;
        if (lineMat) lineMat.opacity = 0.26 * fadeOut;
        heroScene.rotation.x += ((this.scrollVelocity * 0.0028) - heroScene.rotation.x) * 0.08;
        heroScene.rotation.y = this.heroProgress * 0.22;
        const mx = mouseNDC.x * 6.5;
        const my = mouseNDC.y * 4.0;

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const driftX = basePos[i3] + Math.sin(t * 0.55 + i * 0.01) * 0.35;
          const driftY = basePos[i3 + 1] + Math.cos(t * 0.45 + i * 0.013) * 0.3;
          const driftZ = basePos[i3 + 2];

          let gx = driftX + (targetPos[i3] - driftX) * morph;
          let gy = driftY + (targetPos[i3 + 1] - driftY) * morph;
          const gz = driftZ + (targetPos[i3 + 2] - driftZ) * morph;

          const dx = gx - mx;
          const dy = gy - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < 3.2 && d2 > 0.0001) {
            const force = (1 - d2 / 3.2) * 1.15;
            const inv = 1 / Math.sqrt(d2);
            gx += dx * inv * force;
            gy += dy * inv * force;
          }

          currPos[i3] += (gx - currPos[i3]) * 0.09;
          currPos[i3 + 1] += (gy - currPos[i3 + 1]) * 0.09;
          currPos[i3 + 2] += (gz - currPos[i3 + 2]) * 0.09;
        }
        ptsGeometry.attributes.position.needsUpdate = true;

        // Update network edges among hub nodes
        let edgeIdx = 0;
        const maxEdges = hubCount * 3;
        for (let a = 0; a < hubCount && edgeIdx < maxEdges; a++) {
          const a3 = a * 3;
          for (let b = a + 1; b < hubCount && edgeIdx < maxEdges; b++) {
            const b3 = b * 3;
            const dx = currPos[a3] - currPos[b3];
            const dy = currPos[a3 + 1] - currPos[b3 + 1];
            if (dx * dx + dy * dy < 3.8) {
              const e6 = edgeIdx * 6;
              linePos[e6] = currPos[a3];
              linePos[e6 + 1] = currPos[a3 + 1];
              linePos[e6 + 2] = currPos[a3 + 2];
              linePos[e6 + 3] = currPos[b3];
              linePos[e6 + 4] = currPos[b3 + 1];
              linePos[e6 + 5] = currPos[b3 + 2];
              edgeIdx++;
            }
          }
        }
        lineGeo.setDrawRange(0, edgeIdx * 2);
        lineGeo.attributes.position.needsUpdate = true;

        const hr = heroEl.getBoundingClientRect();
        const hTop = Math.max(0, hr.top);
        const hBot = Math.min(window.innerHeight, hr.bottom);
        if (hBot > hTop) {
          renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
          renderer.setScissor(0, window.innerHeight - hBot, window.innerWidth, hBot - hTop);
          renderer.render(heroScene, heroCam);
        }
      }

      if (visible.about && aboutView) {
        aboutView.uniforms.uTime.value = t;
        aboutView.uniforms.uHover.value += (this.hoverAbout - aboutView.uniforms.uHover.value) * 0.12;
        if (aboutView.uniforms.uHover.value > 0.01) {
          renderDomBox(aboutView, aboutBox);
        }
      }

      if (visible.security && secView) {
        secView.uniforms.uTime.value = t;
        secView.uniforms.uVelocity.value += (this.scrollVelocity - secView.uniforms.uVelocity.value) * 0.15;
        if (Math.abs(secView.uniforms.uVelocity.value) > 0.35) {
          renderDomBox(secView, secBox);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    startLoop();
  }
};

/* =========================================================================
   MODULE: cursor (Dot + Ring + Particle Trail + Spotlight + Follow Image + 3D Tilt)
========================================================================= */
function initCursor() {
  if (!FEATURES.cursor || liteMode.active || !window.gsap) return;
  const isFine = window.matchMedia('(pointer: fine)').matches;
  if (isFine) document.body.classList.add('has-custom-cursor');

  const dot = isFine ? document.getElementById('cursor-dot') : null;
  const ring = isFine ? document.getElementById('cursor-ring') : null;
  const spotlight = document.getElementById('cursor-spotlight');
  const followBox = isFine ? document.getElementById('mouse-follow-img') : null;
  const followImg = isFine ? document.getElementById('mouse-follow-el') : null;
  const followCap = isFine ? document.getElementById('mouse-follow-cap') : null;

  const xDot = dot ? window.gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' }) : null;
  const yDot = dot ? window.gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' }) : null;
  const xRing = ring ? window.gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' }) : null;
  const yRing = ring ? window.gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' }) : null;
  const xFol = followBox ? window.gsap.quickTo(followBox, 'x', { duration: 0.32, ease: 'power3.out' }) : null;
  const yFol = followBox ? window.gsap.quickTo(followBox, 'y', { duration: 0.32, ease: 'power3.out' }) : null;
  const rFol = followBox ? window.gsap.quickTo(followBox, 'rotation', { duration: 0.35, ease: 'power2.out' }) : null;

  // Universal Cursor & Touch Particle Trail + Heading Reveal Spark Emitter (PC + Mobile)
  const pCanvas = document.getElementById('mouse-particles');
  const pCtx = pCanvas?.getContext('2d');
  const sparks = [];
  const palette = ['242, 92, 5', '255, 138, 61', '255, 198, 128'];
  const resizeSparks = () => {
    if (!pCanvas || !pCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pCanvas.width = window.innerWidth * dpr;
    pCanvas.height = window.innerHeight * dpr;
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeSparks();
  window.addEventListener('resize', resizeSparks);

  const spawnSparks = (x, y, count = 2, burst = false) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = burst ? (1.1 + Math.random() * 3.8) : (0.35 + Math.random() * 1.4);
      sparks.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - (burst ? 0.35 : 0),
        sz: burst ? (2.2 + Math.random() * 2.8) : (1.4 + Math.random() * 2.2),
        rgb: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: burst ? 0.015 : 0.028
      });
    }
    if (sparks.length > 180) sparks.splice(0, sparks.length - 180);
  };

  window.__spawnSparks = spawnSparks;
  window.__emitHeadingParticles = (el, total = 22) => {
    if (!el || !pCtx) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.bottom < 0 || r.top > window.innerHeight) return;
    const minX = Math.max(12, r.left);
    const maxX = Math.min(window.innerWidth - 12, r.right);
    const spanW = Math.max(40, maxX - minX);
    for (let i = 0; i < total; i++) {
      const px = minX + (spanW * (i / Math.max(1, total - 1))) + (Math.random() - 0.5) * 18;
      const py = r.top + r.height * (0.25 + Math.random() * 0.55);
      spawnSparks(px, py, 2, true);
    }
  };

  const tickSparks = () => {
    if (pCtx) {
      pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= s.decay;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        pCtx.beginPath();
        pCtx.arc(s.x, s.y, s.sz * s.life, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(${s.rgb}, ${s.life * 0.86})`;
        pCtx.fill();
      }
    }
    requestAnimationFrame(tickSparks);
  };
  requestAnimationFrame(tickSparks);

  let prevX = 0;
  const emitMoveAt = (x, y, targetEl, countBase = 2) => {
    if (spotlight) {
      spotlight.style.setProperty('--gx', `${x}px`);
      spotlight.style.setProperty('--gy', `${y}px`);
    }
    const onHeading = targetEl && targetEl.closest && targetEl.closest('h1, h2');
    spawnSparks(x, y, onHeading ? 4 : countBase, !!onHeading);
  };

  window.addEventListener('pointerdown', (e) => spawnSparks(e.clientX, e.clientY, 14, true), { passive: true });
  window.addEventListener('touchstart', (e) => {
    const t = e.touches && e.touches[0];
    if (t) emitMoveAt(t.clientX, t.clientY, e.target, 8);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    const t = e.touches && e.touches[0];
    if (t) emitMoveAt(t.clientX, t.clientY, e.target, 2);
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    const dx = e.clientX - prevX;
    prevX = e.clientX;
    if (isFine && dot && ring) {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    }
    emitMoveAt(e.clientX, e.clientY, e.target, 2);
    if (xFol && yFol && rFol && followBox?.classList.contains('is-visible')) {
      xFol(e.clientX + 24);
      yFol(e.clientY - 56);
      rFol(Math.max(-8, Math.min(8, dx * 0.35)));
    }
  }, { passive: true });

  if (!isFine) return;

  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      ring.textContent = target.getAttribute('data-cursor').toUpperCase();
      ring.classList.add('is-label');
    } else {
      ring.textContent = '';
      ring.classList.remove('is-label');
    }

    const followTarget = e.target.closest('[data-follow-img]');
    if (followTarget && followBox) {
      const src = followTarget.getAttribute('data-follow-img');
      const lbl = followTarget.getAttribute('data-follow-label') || '';
      if (followImg && src) followImg.src = src;
      if (followCap) followCap.textContent = lbl;
      followBox.classList.add('is-visible');
    }
  });

  document.addEventListener('pointerout', (e) => {
    const fromFollow = e.target.closest('[data-follow-img]');
    if (fromFollow && (!e.relatedTarget || !fromFollow.contains(e.relatedTarget))) {
      followBox?.classList.remove('is-visible');
    }
  });

  // 3D Mouse Tilt on interactive cards (delegated so i18n re-renders keep working)
  const tiltSelector = '.stat-card, .currently-card, .kpi-card, .pillar-card, .case-card, .timeline-card, .lead-stat, .portrait-frame';
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.target.closest(tiltSelector);
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg)`;
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest(tiltSelector);
    if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
      card.style.transform = '';
    }
  });

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.26;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.26;
      window.gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('pointerleave', () => {
      window.gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* =========================================================================
   MODULE: audio (Web Audio API procedural NOC drone, off by default)
========================================================================= */
const soundEngine = {
  ctx: null,
  gain: null,
  active: false,
  toggle() {
    if (!FEATURES.sound) return;
    const btn = document.getElementById('sound-toggle');
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      this.gain = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.value = 55;
      osc2.type = 'triangle';
      osc2.frequency.value = 110.4;
      filter.type = 'lowpass';
      filter.frequency.value = 190;
      this.gain.gain.value = 0.0001;
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(this.gain);
      this.gain.connect(this.ctx.destination);
      osc1.start();
      osc2.start();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.active = !this.active;
    const now = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.exponentialRampToValueAtTime(this.active ? 0.045 : 0.0001, now + 0.4);
    btn.classList.toggle('is-sound-on', this.active);
    btn.setAttribute('aria-pressed', String(this.active));
    showToast(this.active ? 'Ambient NOC drone active' : 'Audio muted');
  }
};

/* =========================================================================
   MODULE: palette (Ctrl/Cmd+K fuzzy search + focus trap)
========================================================================= */
const palette = {
  backdrop: null,
  input: null,
  list: null,
  selectedIdx: 0,
  releaseFocus: null,
  prevFocus: null,
  items: [],
  init() {
    if (!FEATURES.palette) return;
    this.backdrop = document.getElementById('palette-backdrop');
    this.input = document.getElementById('palette-input');
    this.list = document.getElementById('palette-list');

    document.getElementById('palette-trigger')?.addEventListener('click', () => this.open());
    document.getElementById('palette-close-btn')?.addEventListener('click', () => this.close());
    this.backdrop?.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.backdrop.classList.contains('is-open') ? this.close() : this.open();
      } else if (e.key === 'Escape' && this.backdrop.classList.contains('is-open')) {
        this.close();
      }
    });

    this.input?.addEventListener('input', () => {
      this.selectedIdx = 0;
      this.render();
    });

    this.input?.addEventListener('keydown', (e) => {
      const btns = [...this.list.querySelectorAll('.palette-item')];
      if (!btns.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.selectedIdx = (this.selectedIdx + 1) % btns.length;
        this.renderSelection(btns);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.selectedIdx = (this.selectedIdx - 1 + btns.length) % btns.length;
        this.renderSelection(btns);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        btns[this.selectedIdx]?.click();
      }
    });
  },
  buildActions() {
    const dict = CONTENT[currentLang];
    const navActions = dict.chapters.map((ch) => ({
      label: `Jump to ${ch.num} / ${ch.name}`,
      kbd: ch.num,
      run: () => scrollToTarget(ch.id)
    }));
    return [
      ...navActions,
      { label: `Toggle Language (Current: ${currentLang.toUpperCase()})`, kbd: 'EN/HI', run: () => toggleLanguage() },
      { label: `Toggle Ambient NOC Sound`, kbd: 'AUDIO', run: () => soundEngine.toggle() },
      { label: `Copy Email (${CONTENT.contactInfo.email})`, kbd: 'COPY', run: () => copyEmail() },
      { label: `${liteMode.active ? 'Disable' : 'Enable'} Lite Mode`, kbd: 'PERF', run: () => liteMode.toggle() }
    ];
  },
  fuzzyMatch(query, text) {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    let qi = 0;
    const t = text.toLowerCase();
    for (let i = 0; i < t.length && qi < q.length; i++) {
      if (t[i] === q[qi]) qi++;
    }
    return qi === q.length;
  },
  render() {
    const q = this.input.value;
    this.items = this.buildActions().filter((a) => this.fuzzyMatch(q, a.label));
    this.list.innerHTML = this.items.map((item, idx) => `
      <li>
        <button type="button" class="palette-item" role="option" aria-selected="${idx === this.selectedIdx}" data-pidx="${idx}">
          <span>${item.label}</span>
          <kbd>${item.kbd}</kbd>
        </button>
      </li>
    `).join('');
    this.list.querySelectorAll('.palette-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pidx);
        this.close();
        this.items[idx]?.run();
      });
    });
  },
  renderSelection(btns) {
    btns.forEach((b, i) => b.setAttribute('aria-selected', String(i === this.selectedIdx)));
  },
  open() {
    this.prevFocus = document.activeElement;
    this.backdrop.hidden = false;
    this.backdrop.classList.add('is-open');
    this.input.value = '';
    this.selectedIdx = 0;
    this.render();
    this.releaseFocus = trapFocus(this.backdrop);
    setTimeout(() => this.input.focus(), 20);
  },
  close() {
    this.backdrop.classList.remove('is-open');
    this.backdrop.hidden = true;
    this.releaseFocus?.();
    this.prevFocus?.focus();
  }
};

function copyEmail() {
  const mail = CONTENT.contactInfo.email;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(mail).then(() => showToast(`Copied ${mail}`)).catch(() => showToast(mail));
  } else {
    showToast(mail);
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'hi' : 'en', true);
}

/* =========================================================================
   MODULE: terminal (Auto-scrolling NOC logs + interactive CLI with history)
========================================================================= */
function initTerminal() {
  const stream = document.getElementById('terminal-stream');
  const output = document.getElementById('terminal-output');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  if (!stream || !output || !form || !input) return;

  const sampleLogs = [
    { cls: 'log-ok', msg: '[OK] AD & Entra ID sync complete across DC-01 & DC-02' },
    { cls: 'log-ok', msg: '[OK] Backup verified: 3-2-1 immutable snapshot' },
    { cls: 'log-warn', msg: '[WARN] Patch window scheduled: 02:00 IST Ring-B' },
    { cls: 'log-info', msg: '[INFO] Zabbix telemetry: 124/124 hosts healthy' },
    { cls: 'log-ok', msg: '[OK] IT Portal Web API & SSL healthcheck 200 OK' },
    { cls: 'log-ok', msg: '[OK] IPSec VPN tunnel DEL-BLR latency 11ms' },
    { cls: 'log-ok', msg: '[OK] Intune MDM & Conditional Access policy enforced' },
    { cls: 'log-info', msg: '[INFO] PRTG sensor check: Core Switch CPU 14%' }
  ];

  let logPtr = 0;
  const pushLog = () => {
    const entry = sampleLogs[logPtr % sampleLogs.length];
    logPtr++;
    const time = new Date().toTimeString().slice(0, 8);
    const div = document.createElement('div');
    div.className = entry.cls;
    div.textContent = `${time} ${entry.msg}`;
    stream.appendChild(div);
    if (stream.children.length > 24) stream.removeChild(stream.firstChild);
    stream.scrollTop = stream.scrollHeight;
  };

  for (let i = 0; i < 5; i++) pushLog();
  if (!liteMode.active) setInterval(pushLog, 2600);

  const printOut = (html) => {
    const div = document.createElement('div');
    div.style.marginBottom = '8px';
    div.innerHTML = html;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  };

  printOut('<span class="log-info">NOC Shell Ready.</span> Type <span class="log-ok">help</span> to inspect commands.');

  const history = [];
  let histIdx = 0;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      histIdx = Math.max(0, histIdx - 1);
      input.value = history[histIdx] || '';
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      histIdx = Math.min(history.length, histIdx + 1);
      input.value = history[histIdx] || '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cmd = input.value.trim();
    if (!cmd) return;
    history.push(cmd);
    histIdx = history.length;
    input.value = '';
    printOut(`<span class="log-info">$</span> <span class="log-ok">${cmd.replace(/</g, '&lt;')}</span>`);

    const key = cmd.toLowerCase();
    if (key === 'help') {
      printOut('Commands: <span class="log-ok">whoami</span>, <span class="log-ok">skills</span>, <span class="log-ok">experience</span>, <span class="log-ok">contact</span>, <span class="log-ok">clear</span>');
    } else if (key === 'whoami') {
      printOut('MD Khalid — Senior IT Executive &amp; Web Developer | Delhi, India | 99.9% uptime across 120+ servers, 1,500+ users &amp; web platforms.');
    } else if (key === 'skills') {
      printOut(CONTENT[currentLang].skillsList.join(' • '));
    } else if (key === 'experience') {
      printOut(CONTENT.en.timeline.map((t) => `<span class="log-info">${t.year}</span> → ${t.role}`).join('<br>'));
    } else if (key === 'contact') {
      printOut(`Email: <span class="log-ok">${CONTENT.contactInfo.email}</span> | Phone/WA: <span class="log-ok">${CONTENT.contactInfo.phone}</span> | LinkedIn: linkedin.com/in/khaliditengineer | ${CONTENT.contactInfo.location}`);
    } else if (key === 'clear') {
      output.innerHTML = '';
    } else {
      printOut(`<span class="log-warn">Unknown command:</span> "${cmd.replace(/</g, '&lt;')}". Type <span class="log-ok">help</span>.`);
    }
  });
}

/* =========================================================================
   MODULE: sections (All 8 Chapters GSAP Choreography + Video Scrub + Status HUD)
========================================================================= */
function initStatusWidget() {
  const widget = document.getElementById('status-widget');
  if (!widget || !FEATURES.statusWidget) {
    widget?.remove();
    return;
  }
  const toggleBtn = document.getElementById('status-toggle-btn');
  if (window.innerWidth < 768) {
    widget.classList.add('is-collapsed');
    if (toggleBtn) {
      toggleBtn.textContent = '+';
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  }
  toggleBtn?.addEventListener('click', () => {
    const collapsed = widget.classList.toggle('is-collapsed');
    toggleBtn.textContent = collapsed ? '+' : '−';
    toggleBtn.setAttribute('aria-expanded', String(!collapsed));
  });

  const uptimeEl = document.getElementById('status-uptime');
  const sparkCanvas = document.getElementById('status-sparkline');
  let secs = 142 * 86400 + 7 * 3600 + 31 * 60 + 9;
  const pts = [11, 13, 10, 12, 11, 14, 11, 10, 12, 11];

  const updateHud = () => {
    secs++;
    const d = Math.floor(secs / 86400);
    const h = Math.floor((secs % 86400) / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (uptimeEl) uptimeEl.textContent = `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    pts.shift();
    pts.push(9 + Math.round(Math.random() * 5));
    if (sparkCanvas && !widget.classList.contains('is-collapsed')) {
      drawSparkline(sparkCanvas, pts, '#10B981');
    }
  };
  if (sparkCanvas) drawSparkline(sparkCanvas, pts, '#10B981');
  if (!liteMode.active) setInterval(updateHud, 1200);
}

function initLiteScrollReveals() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.glass-card:not(.is-in), section:not(#ch-hero) h2:not(.sr-only):not(.is-in), .timeline-item:not(.is-in), .about-secondary-media:not(.is-in), .leadership-media:not(.is-in), #security-shader-box:not(.is-in)');
  if (!targets.length) return;
  targets.forEach((el) => el.classList.add('lite-reveal'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  targets.forEach((el) => obs.observe(el));
}

function initSectionsChoreography() {
  if (liteMode.active || !window.gsap || !window.ScrollTrigger) {
    initLiteScrollReveals();
    return;
  }
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;

  // Velocity skew & WebGL scroll velocity feed
  let lastScrollY = window.scrollY;
  const skewEls = gsap.utils.toArray('.vel-skew');
  ST.addEventListener('scrollEnd', () => {
    webglController.scrollVelocity = 0;
    gsap.to(skewEls, { skewY: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
  });
  gsap.ticker.add(() => {
    const vel = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    webglController.scrollVelocity = vel;
    const skew = Math.max(-3, Math.min(3, vel * -0.06));
    if (Math.abs(skew) > 0.05) {
      gsap.set(skewEls, { skewY: Number(skew.toFixed(2)) });
    }
  });

  // CH.01 HERO ENTRANCE + PINNED SCROLL
  const typingEl = document.getElementById('hero-typing-text');
  if (typingEl) {
    const fullStr = '> systems.status: ALL ONLINE';
    typingEl.textContent = '>';
    let ti = 1;
    const typeTimer = setInterval(() => {
      ti++;
      typingEl.textContent = fullStr.slice(0, ti);
      if (ti >= fullStr.length) clearInterval(typeTimer);
    }, 38);
  }

  const heroOutline = document.getElementById('hero-title-outline');
  const heroFill = document.getElementById('hero-title-fill');
  const heroH1 = heroOutline?.closest('h1');
  if (heroOutline) {
    const splitHero = new SplitTextLite(heroOutline, { type: 'chars' });
    gsap.from(splitHero.chars, {
      yPercent: 55,
      rotateX: -30,
      transformPerspective: 700,
      opacity: 0,
      filter: 'blur(12px)',
      duration: 1.05,
      stagger: 0.045,
      ease: 'expo.out',
      onStart: () => {
        if (window.__emitHeadingParticles && heroH1) window.__emitHeadingParticles(heroH1, 24);
      }
    });
  }

  // Hero supporting text 2026 kinetic entrance
  const heroTag = document.querySelector('.hero-chapter-tag');
  if (heroTag) {
    gsap.fromTo(heroTag,
      { opacity: 0, letterSpacing: '0.38em', filter: 'blur(6px)', y: 12 },
      { opacity: 1, letterSpacing: '0.2em', filter: 'blur(0px)', y: 0, duration: 0.9, delay: 0.1, ease: 'expo.out' }
    );
  }

  // Helper: wrap words into .reveal-word-mask > .reveal-word-inner
  const wrapWordsInNode = (el) => {
    if (el.querySelector('.reveal-word-inner')) return [...el.querySelectorAll('.reveal-word-inner')];
    const wrapWordText = (txt) => {
      const frag = document.createDocumentFragment();
      txt.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '));
        } else {
          const mask = document.createElement('span');
          mask.className = 'reveal-word-mask';
          const inner = document.createElement('span');
          inner.className = 'reveal-word-inner';
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
        }
      });
      return frag;
    };

    const children = [...el.childNodes];
    children.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        if (node.textContent.trim()) node.replaceWith(wrapWordText(node.textContent));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.querySelector('.hover-char')) {
          const mask = document.createElement('span');
          mask.className = 'reveal-word-mask';
          const inner = document.createElement('span');
          inner.className = 'reveal-word-inner';
          node.parentNode.insertBefore(mask, node);
          inner.appendChild(node);
          mask.appendChild(inner);
        } else {
          node.replaceChildren(wrapWordText(node.textContent));
        }
      }
    });
    return [...el.querySelectorAll('.reveal-word-inner')];
  };

  // Helper: wrap plain-text paragraph words for 2026 scroll-scrubbed reading highlight
  const wrapScrubWords = (el) => {
    if (el.querySelector('.scrub-word')) return [...el.querySelectorAll('.scrub-word')];
    const txt = el.textContent.trim();
    if (!txt) return [];
    const frag = document.createDocumentFragment();
    txt.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(' '));
      } else {
        const span = document.createElement('span');
        span.className = 'scrub-word';
        span.textContent = part;
        frag.appendChild(span);
      }
    });
    el.replaceChildren(frag);
    return [...el.querySelectorAll('.scrub-word')];
  };

  // Shared Swishy "Simulation Terminated" Typewriter + Brackets + Underline + RGB-Split Glitch Controller
  const createSimBlock = ({
    blockEl,
    primaryEl,
    primaryCur,
    primaryFallbackKey,
    secondaryEl = null,
    secondaryCur = null,
    secondaryFallbackKey = null,
    underlineEl = null,
    primaryDurationMs = 1150,
    secondaryDurationMs = 1350,
    initialDelayMs = 180,
    isActiveCheck = () => true
  }) => {
    if (!blockEl || !primaryEl) return null;
    const brL = blockEl.querySelector('.sim-bracket--l');
    const brR = blockEl.querySelector('.sim-bracket--r');
    let timers = [];
    let glitchLoop = null;
    let completed = false;

    const clearAll = () => {
      timers.forEach((id) => { clearTimeout(id); clearInterval(id); });
      timers = [];
      if (glitchLoop) { clearInterval(glitchLoop); glitchLoop = null; }
    };

    const triggerGlitch = (dur = 230) => {
      primaryEl.classList.add('is-glitching');
      secondaryEl?.classList.add('is-glitching');
      const tid = setTimeout(() => {
        primaryEl.classList.remove('is-glitching');
        secondaryEl?.classList.remove('is-glitching');
      }, dur);
      timers.push(tid);
    };

    const typeInto = (el, cursorEl, fullText, totalMs, onDone) => {
      let idx = 0;
      const stepMs = Math.max(12, Math.min(44, Math.round(totalMs / Math.max(1, fullText.length))));
      cursorEl?.classList.remove('is-hidden');
      const iv = setInterval(() => {
        idx++;
        el.textContent = fullText.slice(0, idx);
        if (idx >= fullText.length) {
          clearInterval(iv);
          cursorEl?.classList.add('is-hidden');
          onDone?.();
        }
      }, stepMs);
      timers.push(iv);
    };

    const run = () => {
      clearAll();
      completed = false;
      const pText = (CONTENT[currentLang][primaryFallbackKey] || primaryEl.getAttribute('data-text') || primaryEl.textContent || '').trim();
      primaryEl.setAttribute('data-text', pText);
      primaryEl.classList.remove('is-glitching');
      primaryEl.textContent = '';
      primaryCur?.classList.remove('is-hidden');

      let sText = '';
      if (secondaryEl) {
        sText = (CONTENT[currentLang][secondaryFallbackKey] || secondaryEl.getAttribute('data-text') || secondaryEl.textContent || '').trim();
        secondaryEl.setAttribute('data-text', sText);
        secondaryEl.classList.remove('is-glitching');
        secondaryEl.textContent = '';
        secondaryCur?.classList.add('is-hidden');
      }

      blockEl.classList.remove('is-glow');
      if (underlineEl) gsap.set(underlineEl, { scaleX: 0 });

      if (brL && brR) {
        gsap.fromTo(brL, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: 'back.out(1.7)' });
        gsap.fromTo(brR, { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: 'back.out(1.7)' });
      }

      const startTimer = setTimeout(() => {
        typeInto(primaryEl, primaryCur, pText, primaryDurationMs, () => {
          blockEl.classList.add('is-glow');
          if (underlineEl) gsap.to(underlineEl, { scaleX: 1, duration: 0.6, ease: 'expo.out' });
          triggerGlitch(220);

          if (secondaryEl && sText) {
            typeInto(secondaryEl, secondaryCur, sText, secondaryDurationMs, () => {
              completed = true;
              triggerGlitch(210);
              timers.push(setTimeout(() => triggerGlitch(180), 820));
            });
          } else {
            completed = true;
            timers.push(setTimeout(() => triggerGlitch(180), 820));
          }
        });
      }, initialDelayMs);
      timers.push(startTimer);

      glitchLoop = setInterval(() => {
        if (isActiveCheck()) {
          triggerGlitch(200);
          timers.push(setTimeout(() => triggerGlitch(160), 750));
        }
      }, 4200);
    };

    return {
      run,
      triggerGlitch,
      isCompleted: () => completed
    };
  };

  const simHeroCtrl = createSimBlock({
    blockEl: document.getElementById('sim-term-block'),
    primaryEl: document.getElementById('sim-sub-text'),
    primaryCur: document.getElementById('sim-sub-cursor'),
    primaryFallbackKey: 'heroRole',
    secondaryEl: document.getElementById('sim-tag-text'),
    secondaryCur: document.getElementById('sim-tag-cursor'),
    secondaryFallbackKey: 'tagline',
    underlineEl: document.getElementById('sim-underline'),
    primaryDurationMs: 1150,
    secondaryDurationMs: 1350,
    initialDelayMs: 180,
    isActiveCheck: () => webglController.heroProgress < 0.55
  });

  const scrollSimInstances = [];
  const registerScrollSimBlock = (triggerSelector, cfg) => {
    let inView = false;
    const ctrl = createSimBlock({ ...cfg, isActiveCheck: () => inView });
    if (!ctrl) return;
    scrollSimInstances.push({ ctrl, isInView: () => inView });
    ST.create({
      trigger: triggerSelector,
      start: 'top 90%',
      end: 'bottom 10%',
      onEnter: () => {
        inView = true;
        ctrl.run();
      },
      onLeave: () => { inView = false; },
      onEnterBack: () => {
        inView = true;
        if (ctrl.isCompleted()) ctrl.triggerGlitch(240);
        else ctrl.run();
      },
      onLeaveBack: () => { inView = false; }
    });
  };

  registerScrollSimBlock('#sim-about-block', {
    blockEl: document.getElementById('sim-about-block'),
    primaryEl: document.getElementById('sim-about-text'),
    primaryCur: document.getElementById('sim-about-cursor'),
    primaryFallbackKey: 'aboutLead',
    underlineEl: document.getElementById('sim-about-underline'),
    primaryDurationMs: 1300,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#ch-capabilities', {
    blockEl: document.getElementById('sim-cap-block'),
    primaryEl: document.getElementById('sim-cap-a'),
    primaryCur: document.getElementById('sim-cap-cur-a'),
    primaryFallbackKey: 'capHeadingA',
    secondaryEl: document.getElementById('sim-cap-b'),
    secondaryCur: document.getElementById('sim-cap-cur-b'),
    secondaryFallbackKey: 'capHeadingB',
    underlineEl: document.getElementById('sim-cap-underline'),
    primaryDurationMs: 420,
    secondaryDurationMs: 650,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#sim-skills-block', {
    blockEl: document.getElementById('sim-skills-block'),
    primaryEl: document.getElementById('sim-skills-a'),
    primaryCur: document.getElementById('sim-skills-cur-a'),
    primaryFallbackKey: 'skillsHeadingA',
    secondaryEl: document.getElementById('sim-skills-b'),
    secondaryCur: document.getElementById('sim-skills-cur-b'),
    secondaryFallbackKey: 'skillsHeadingB',
    underlineEl: document.getElementById('sim-skills-underline'),
    primaryDurationMs: 560,
    secondaryDurationMs: 640,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#sim-cc-block', {
    blockEl: document.getElementById('sim-cc-block'),
    primaryEl: document.getElementById('sim-cc-a'),
    primaryCur: document.getElementById('sim-cc-cur-a'),
    primaryFallbackKey: 'ccHeadingA',
    secondaryEl: document.getElementById('sim-cc-b'),
    secondaryCur: document.getElementById('sim-cc-cur-b'),
    secondaryFallbackKey: 'ccHeadingB',
    underlineEl: document.getElementById('sim-cc-underline'),
    primaryDurationMs: 360,
    secondaryDurationMs: 700,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#sim-sec-block', {
    blockEl: document.getElementById('sim-sec-block'),
    primaryEl: document.getElementById('sim-sec-a'),
    primaryCur: document.getElementById('sim-sec-cur-a'),
    primaryFallbackKey: 'secHeadingA',
    secondaryEl: document.getElementById('sim-sec-b'),
    secondaryCur: document.getElementById('sim-sec-cur-b'),
    secondaryFallbackKey: 'secHeadingB',
    underlineEl: document.getElementById('sim-sec-underline'),
    primaryDurationMs: 540,
    secondaryDurationMs: 480,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#sim-journey-block', {
    blockEl: document.getElementById('sim-journey-block'),
    primaryEl: document.getElementById('sim-journey-a'),
    primaryCur: document.getElementById('sim-journey-cur-a'),
    primaryFallbackKey: 'journeyHeadingA',
    secondaryEl: document.getElementById('sim-journey-b'),
    secondaryCur: document.getElementById('sim-journey-cur-b'),
    secondaryFallbackKey: 'journeyHeadingB',
    underlineEl: document.getElementById('sim-journey-underline'),
    primaryDurationMs: 480,
    secondaryDurationMs: 560,
    initialDelayMs: 60
  });

  registerScrollSimBlock('#sim-contact-block', {
    blockEl: document.getElementById('sim-contact-block'),
    primaryEl: document.getElementById('sim-contact-text'),
    primaryCur: document.getElementById('sim-contact-cursor'),
    primaryFallbackKey: 'contactHeadline',
    underlineEl: document.getElementById('sim-contact-underline'),
    primaryDurationMs: 1100,
    initialDelayMs: 60
  });

  const triggerSimGlitch = (dur = 230) => simHeroCtrl?.triggerGlitch(dur);
  const runSimTerminated = () => {
    simHeroCtrl?.run();
    scrollSimInstances.forEach(({ ctrl, isInView }) => {
      if (isInView()) ctrl.run();
    });
  };
  window.__runSimTerminated = runSimTerminated;
  simHeroCtrl?.run();

  const heroConsole = document.querySelector('.hero-console-line');
  if (heroConsole) {
    gsap.fromTo(heroConsole,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, delay: 0.45, ease: 'expo.out' }
    );
  }

  let prevHeroSparkP = 0;
  let scrollGlitchFired = false;
  const heroTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#ch-hero',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.35,
      onEnterBack: () => {
        scrollGlitchFired = false;
        triggerSimGlitch(220);
      },
      onUpdate: (self) => {
        webglController.heroProgress = self.progress;
        if (self.progress > 0.32 && !scrollGlitchFired) {
          scrollGlitchFired = true;
          triggerSimGlitch(240);
        } else if (self.progress < 0.12) {
          scrollGlitchFired = false;
        }
        if (heroH1 && window.__spawnSparks && self.isActive && Math.abs(self.progress - prevHeroSparkP) > 0.018 && self.progress < 0.72) {
          prevHeroSparkP = self.progress;
          const r = heroH1.getBoundingClientRect();
          if (r.width > 0 && r.bottom > 0 && r.top < window.innerHeight) {
            const sweepX = r.left + Math.min(1, self.progress / 0.65) * r.width;
            const sweepY = r.top + r.height * (0.3 + Math.random() * 0.45);
            window.__spawnSparks(sweepX, sweepY, 3, true);
          }
        }
      }
    }
  });

  heroTl
    .to('#hero-video', { scale: 1.15, ease: 'power2.inOut' }, 0)
    .to('#hero-scrim', { opacity: 0.96, ease: 'none' }, 0)
    .to('#hero-title-fill', { clipPath: 'inset(0 0% 0 0)', ease: 'power2.inOut' }, 0.05)
    .to('.hero-title', { scale: 1.05, y: -22, ease: 'power1.inOut' }, 0.05)
    .to('#letterbox-top', { scaleY: 0, ease: 'power2.inOut' }, 0.15)
    .to('#letterbox-bottom', { scaleY: 0, ease: 'power2.inOut' }, 0.15)
    .to('.hero-scroll-hint', { opacity: 0, y: 12 }, 0.18)
    .to('#ch-hero .hero-chapter-tag', { y: -26, opacity: 0, ease: 'power2.inOut' }, 0.44)
    .to('#ch-hero .sim-term-title', { y: -36, opacity: 0, ease: 'power2.inOut' }, 0.48)
    .to('#sim-underline', { scaleX: 0, opacity: 0, ease: 'power2.inOut' }, 0.50)
    .to('#ch-hero .sim-term-tagline', { y: -46, opacity: 0, ease: 'power2.inOut' }, 0.52)
    .to('#ch-hero .hero-console-line', { y: -56, opacity: 0, ease: 'power2.inOut' }, 0.56)
    .to('#ch-hero .hero-content', { y: -32, opacity: 0, ease: 'power2.inOut' }, 0.65);

  // Universal 2026 Text Choreography across ALL headings, paragraphs, cards, labels & pills
  const initTextChoreography = (isRefresh = false) => {
    ST.getAll().forEach((st) => {
      if (st.vars && typeof st.vars.id === 'string' && (st.vars.id.startsWith('h-reveal-') || st.vars.id.startsWith('t-reveal-'))) {
        st.kill();
      }
    });

    let tid = 0;
    const nextId = (prefix = 't-reveal-') => `${prefix}${tid++}`;

    // 1. Masked 3D Kinetic Blur + Skew Reveal on ALL visible H2s & Leadership Lead H3
    document.querySelectorAll('h2:not(.sr-only):not(#about-heading):not(#cap-heading):not(#skills-heading):not(#cc-heading):not(#sec-heading):not(#journey-heading):not(#contact-giant), h3.about-lead').forEach((heading, idx) => {
      const words = wrapWordsInNode(heading);
      if (!words.length) return;
      const capWrap = heading.closest('#ch-capabilities');
      gsap.fromTo(words,
        { yPercent: 115, rotateX: -24, skewY: 3, opacity: 0, filter: 'blur(8px)' },
        {
          yPercent: 0,
          rotateX: 0,
          skewY: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.045,
          ease: 'power4.out',
          scrollTrigger: {
            id: `h-reveal-${idx}`,
            trigger: capWrap || heading,
            start: 'top 94%',
            end: 'bottom 8%',
            toggleActions: 'play none restart reset',
            onEnter: () => window.__emitHeadingParticles?.(heading, 24),
            onEnterBack: () => window.__emitHeadingParticles?.(heading, 24)
          }
        }
      );
    });

    // 2. Scroll-Scrubbed Reading Word Highlight on narrative copy (About & Leadership)
    document.querySelectorAll('#ch-about .about-copy, .leadership-grid .about-copy').forEach((para) => {
      const scrubWords = wrapScrubWords(para);
      if (!scrubWords.length) return;
      gsap.fromTo(scrubWords,
        { opacity: 0.24, filter: 'blur(2px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            id: nextId(),
            trigger: para,
            start: 'top 90%',
            end: 'top 52%',
            scrub: 0.35
          }
        }
      );
    });

    // 3. Chapter Labels & HUD Badges: clip wipe + tracking settle
    document.querySelectorAll('.chapter-label, .cc-hud-badge, .security-badge-danger').forEach((lbl) => {
      gsap.fromTo(lbl,
        { clipPath: 'inset(0 100% 0 0)', x: -12, opacity: 0 },
        {
          clipPath: 'inset(0 0% 0 0)',
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'expo.out',
          scrollTrigger: {
            id: nextId(),
            trigger: lbl,
            start: 'top 94%',
            end: 'bottom 8%',
            toggleActions: 'play none restart none'
          }
        }
      );
    });

    // 4. Staggered Blur-Up helper for grouped card/list text
    const animateTextGroup = (triggerEl, selector, { stagger = 0.04, start = 'top 93%', once = false } = {}) => {
      const els = [...document.querySelectorAll(selector)];
      if (!els.length || !triggerEl) return;
      gsap.fromTo(els,
        { y: 16, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.7,
          stagger,
          ease: 'power4.out',
          scrollTrigger: {
            id: nextId(),
            trigger: triggerEl,
            start,
            end: 'bottom 8%',
            toggleActions: once ? 'play none none none' : 'play none restart none'
          }
        }
      );
    };

    animateTextGroup(document.getElementById('about-stats'), '#about-stats .stat-label', { stagger: 0.06 });
    animateTextGroup(document.querySelector('.currently-card'), '.currently-card .currently-item span, .currently-card .currently-item strong', { stagger: 0.04 });
    animateTextGroup(document.getElementById('ch-capabilities'), '#cap-track .cap-card h3, #cap-track .cap-card p, #cap-track .cap-card .chip', { stagger: 0.018 });
    animateTextGroup(document.getElementById('skill-rings-grid'), '#skill-rings-grid .ring-label, #skill-rings-grid .ring-val', { stagger: 0.04 });
    animateTextGroup(document.getElementById('skills-matrix'), '#skills-matrix .skill-pill', { stagger: 0.025 });
    animateTextGroup(document.getElementById('kpi-grid'), '#kpi-grid .kpi-top span, .sample-note', { stagger: 0.05 });
    animateTextGroup(document.getElementById('security-pillars'), '#security-pillars .pillar-card h4, #security-pillars .pillar-card p', { stagger: 0.04 });
    animateTextGroup(document.getElementById('cases-grid'), '#cases-grid .case-tag, #cases-grid h4, #cases-grid .case-metric, #cases-grid .case-par, #cases-grid .case-cta', { stagger: 0.022 });
    animateTextGroup(document.getElementById('lead-stats-row'), '#lead-stats-row .lead-stat strong, #lead-stats-row .lead-stat span', { stagger: 0.05 });

    // 5. Timeline Cards Text Stagger (per timeline item)
    document.querySelectorAll('.timeline-item').forEach((item) => {
      const targets = [...item.querySelectorAll('.timeline-year, .timeline-card h3, .timeline-card p')];
      if (!targets.length) return;
      gsap.fromTo(targets,
        { y: 16, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.7,
          stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: {
            id: nextId(),
            trigger: item,
            start: 'top 92%',
            end: 'bottom 8%',
            toggleActions: 'play none restart none'
          }
        }
      );
    });

    // 6. Contact & Footer Text Reveals (trigger near bottom safely)
    animateTextGroup(document.getElementById('contact-stage'), '.contact-inner .about-copy, .contact-links .pill-btn, .contact-form .field-group label', { stagger: 0.04, start: 'top 96%', once: true });
    animateTextGroup(document.querySelector('.site-footer'), '.footer-copy, .back-top-btn', { stagger: 0.06, start: 'top 98%', once: true });
  };
  window.__refreshHeadingReveals = () => initTextChoreography(true);
  window.__refreshTextReveals = (isRefresh) => initTextChoreography(isRefresh);

  // Chapter line reveals (bidirectional)
  document.querySelectorAll('.chapter-line').forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: line,
        start: 'top 92%',
        end: 'bottom 8%',
        toggleActions: 'play none restart none'
      }
    });
  });

  // CH.02 ABOUT: Portrait clip reveal, SplitText line masks, bidirectional counters
  gsap.from('#about-portrait-box', {
    clipPath: 'inset(18% 0% 18% 0%)',
    scale: 1.08,
    duration: 1.1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '#about-portrait-box',
      start: 'top 90%',
      end: 'bottom 10%',
      toggleActions: 'play none restart none'
    }
  });

  document.querySelectorAll('.split-lines:not(h1):not(h2):not(.about-copy)').forEach((el) => {
    const split = new SplitTextLite(el, { type: 'lines' });
    gsap.from(split.lines, {
      yPercent: 110,
      opacity: 0,
      duration: 0.85,
      stagger: 0.07,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        end: 'bottom 8%',
        toggleActions: 'play none restart none'
      }
    });
  });

  document.querySelectorAll('#about-stats .stat-num').forEach((el) => {
    const target = parseFloat(el.dataset.countTarget);
    const dec = Number(el.dataset.countDecimals || 0);
    const suf = el.dataset.countSuffix || '';
    const runCount = () => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.2,
        ease: 'expo.out',
        onUpdate: () => {
          el.textContent = (dec ? obj.val.toFixed(dec) : Math.round(obj.val).toLocaleString()) + suf;
        }
      });
    };
    ST.create({
      trigger: el,
      start: 'top 92%',
      end: 'bottom 8%',
      onEnter: runCount,
      onEnterBack: runCount
    });
  });

  // Parallax media
  document.querySelectorAll('.parallax-media img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -10 }, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  // CH.03 INFRASTRUCTURE: Video Scrubbing + 3 Sequential Captions
  const infraVid = document.getElementById('infra-video');
  const captions = [...document.querySelectorAll('#infra-captions .infra-caption')];
  let targetVidTime = 0;
  let scrubPending = false;
  const useScrub = window.innerWidth >= 768 && infraVid;

  if (infraVid && !useScrub) {
    infraVid.loop = true;
    infraVid.play().catch(() => {});
  }

  ST.create({
    trigger: '#ch-infrastructure',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.2,
    onUpdate: (self) => {
      const p = self.progress;
      const rail = document.getElementById('infra-rail-fill');
      if (rail) rail.style.transform = `scaleY(${Math.max(0.08, p)})`;

      if (useScrub && infraVid.readyState >= 1 && isFinite(infraVid.duration) && infraVid.duration > 0) {
        if (!infraVid.paused) infraVid.pause();
        targetVidTime = p * infraVid.duration;
        if (!scrubPending && Math.abs(infraVid.currentTime - targetVidTime) > 0.04) {
          scrubPending = true;
          requestAnimationFrame(() => {
            infraVid.currentTime = targetVidTime;
            scrubPending = false;
          });
        }
      } else if (infraVid && infraVid.paused) {
        infraVid.loop = true;
        infraVid.play().catch(() => {});
      }

      captions.forEach((cap, idx) => {
        let alpha = 0;
        if (idx === 0) alpha = p <= 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.25);
        else if (idx === 1) alpha = Math.max(0, 1 - Math.abs(p - 0.5) / 0.26);
        else alpha = p >= 0.84 ? 1 : Math.max(0, 1 - (0.84 - p) / 0.25);
        cap.style.opacity = String(alpha);
        cap.style.filter = `blur(${((1 - alpha) * 12).toFixed(1)}px)`;
        cap.style.transform = `translateY(${((1 - alpha) * 18).toFixed(1)}px) scale(${(0.97 + alpha * 0.03).toFixed(3)})`;
      });
    }
  });

  // CH.02 ABOUT: Scroll-scrubbed media clip & staggered card depth
  gsap.fromTo('.about-secondary-media',
    { clipPath: 'inset(10% 4% 10% 4% round 16px)', scale: 0.96 },
    {
      clipPath: 'inset(0% 0% 0% 0% round 16px)',
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-secondary-media',
        start: 'top 90%',
        end: 'top 42%',
        scrub: 0.4
      }
    }
  );

  gsap.from('#about-stats .stat-card', {
    y: 34,
    scale: 0.94,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#about-stats',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  gsap.from('.currently-card', {
    y: 28,
    scale: 0.97,
    opacity: 0,
    duration: 0.8,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.currently-card',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  // CH.04 CAPABILITIES: Horizontal Pinned Track across all devices (mobile, tablet, desktop)
  const capTrack = document.getElementById('cap-track');
  const capCounter = document.getElementById('cap-counter');
  const capFill = document.getElementById('cap-progress-fill');
  if (capTrack) {
    gsap.to(capTrack, {
      x: () => -Math.max(0, capTrack.scrollWidth - capTrack.parentElement.clientWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: '#ch-capabilities',
        start: 'top top',
        end: () => `+=${Math.max(400, capTrack.scrollWidth - capTrack.parentElement.clientWidth)}`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const cards = [...capTrack.children];
          const total = Math.max(1, cards.length);
          const idx = Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1));
          if (capCounter) capCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
          if (capFill) capFill.style.transform = `scaleX(${Math.max(1 / total, self.progress)})`;
          cards.forEach((c, cIdx) => c.classList.toggle('is-focus', cIdx === idx - 1));
        }
      }
    });
  }

  document.querySelectorAll('.cap-icon .draw-path').forEach((path) => {
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path.closest('.cap-card'),
        start: 'top 92%',
        end: 'bottom 8%',
        toggleActions: 'play none restart none',
        onEnter: () => { capsRevealed = true; },
        onEnterBack: () => { capsRevealed = true; }
      }
    });
  });

  // CH.05 RADIAL SKILL RINGS & TERMINAL
  gsap.from('#skill-rings-grid .ring-card', {
    y: 28,
    scale: 0.92,
    opacity: 0,
    duration: 0.7,
    stagger: 0.06,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#skill-rings-grid',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  gsap.from('.noc-terminal', {
    y: 36,
    scale: 0.97,
    opacity: 0,
    duration: 0.85,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.noc-terminal',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  document.querySelectorAll('.ring-fill').forEach((circle) => {
    const pct = Number(circle.dataset.pct || 80);
    const offset = 264 - (264 * pct) / 100;
    gsap.to(circle, {
      strokeDashoffset: offset,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: circle.closest('.ring-card'),
        start: 'top 92%',
        end: 'bottom 8%',
        toggleActions: 'play none restart none',
        onEnter: () => { skillsRevealed = true; },
        onEnterBack: () => { skillsRevealed = true; }
      }
    });
  });

  // CH.06 COMMAND CENTER: Circle Clip-Path Reveal, Stage Scale & KPI Count-up
  gsap.fromTo('#cc-visual-stage',
    { scale: 0.94, y: 24 },
    {
      scale: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#cc-visual-stage',
        start: 'top 90%',
        end: 'top 40%',
        scrub: 0.35
      }
    }
  );

  gsap.to('#cc-reveal-vid', {
    clipPath: 'circle(90% at 50% 50%)',
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: '#cc-visual-stage',
      start: 'top 78%',
      end: 'bottom 30%',
      scrub: 0.35
    }
  });

  gsap.from('#kpi-grid .kpi-card', {
    y: 30,
    scale: 0.94,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#kpi-grid',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  document.querySelectorAll('.kpi-value').forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const dec = Number(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    const runKpi = () => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.2,
        ease: 'expo.out',
        onUpdate: () => {
          el.textContent = pre + (dec ? obj.val.toFixed(dec) : Math.round(obj.val).toLocaleString()) + suf;
        }
      });
    };
    ST.create({
      trigger: el,
      start: 'top 92%',
      end: 'bottom 8%',
      onEnter: runKpi,
      onEnterBack: runKpi
    });
  });

  // CH.07 SECURITY SHIELD, SHADER CLIP, PILLARS & CASE STUDIES
  gsap.fromTo('#security-shader-box',
    { clipPath: 'inset(12% 0% 12% 0% round 16px)', scale: 0.96 },
    {
      clipPath: 'inset(0% 0% 0% 0% round 16px)',
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#security-shader-box',
        start: 'top 90%',
        end: 'top 42%',
        scrub: 0.4
      }
    }
  );

  gsap.to('.shield-draw', {
    strokeDashoffset: 0,
    duration: 1.1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '#ch-security',
      start: 'top 85%',
      end: 'bottom 15%',
      toggleActions: 'play none restart none'
    }
  });

  gsap.from('.pillar-card', {
    y: 24,
    opacity: 0,
    duration: 0.8,
    stagger: 0.07,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#security-pillars',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  gsap.from('#cases-grid .case-card', {
    y: 36,
    rotateX: -10,
    transformPerspective: 800,
    opacity: 0,
    duration: 0.8,
    stagger: 0.09,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#cases-grid',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  // CH.08 TIMELINE SPINE, LEADERSHIP, CONTACT & FOOTER
  gsap.to('#timeline-spine-fill', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '#timeline-wrap',
      start: 'top 70%',
      end: 'bottom 70%',
      scrub: 0.3
    }
  });

  document.querySelectorAll('.timeline-item').forEach((item) => {
    gsap.from(item, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 92%',
        end: 'bottom 8%',
        toggleActions: 'play none restart none'
      }
    });
  });

  gsap.fromTo('.leadership-media',
    { clipPath: 'inset(10% 4% 10% 4% round 18px)', scale: 0.96 },
    {
      clipPath: 'inset(0% 0% 0% 0% round 18px)',
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.leadership-media',
        start: 'top 90%',
        end: 'top 44%',
        scrub: 0.4
      }
    }
  );

  gsap.from('#lead-stats-row .lead-stat', {
    y: 22,
    scale: 0.94,
    opacity: 0,
    duration: 0.7,
    stagger: 0.08,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '#lead-stats-row',
      start: 'top 92%',
      end: 'bottom 8%',
      toggleActions: 'play none restart none'
    }
  });

  gsap.fromTo('#contact-stage',
    { scale: 0.96, y: 28 },
    {
      scale: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#contact-stage',
        start: 'top 94%',
        end: 'top 55%',
        scrub: 0.35
      }
    }
  );

  gsap.from('#contact-form', {
    y: 26,
    opacity: 0,
    duration: 0.85,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '#contact-form',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  initTextChoreography(false);
  ST.sort();
  ST.refresh();
  window.addEventListener('load', () => ST.refresh(), { once: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ST.refresh());
  }

  // Keep pinned scroll sections calibrated across mobile address-bar resize & tablet rotation
  let resizeTimer = null;
  const onViewportChange = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ST.refresh(), 180);
  };
  window.addEventListener('resize', onViewportChange, { passive: true });
  window.addEventListener('orientationchange', onViewportChange, { passive: true });
}

/* =========================================================================
   MODULE: modals (Fullscreen Nav Overlay + GSAP Flip Case Study Modal + Contact Form)
========================================================================= */
let releaseNavFocus = null;
let lastNavTrigger = null;

function openMenuOverlay() {
  const overlay = document.getElementById('nav-overlay');
  const btn = document.getElementById('menu-open-btn');
  if (!overlay) return;
  lastNavTrigger = document.activeElement;
  overlay.hidden = false;
  overlay.classList.add('is-open');
  btn?.setAttribute('aria-expanded', 'true');
  releaseNavFocus = trapFocus(overlay);

  if (!liteMode.active && window.gsap) {
    window.gsap.fromTo(overlay.querySelectorAll('.nav-overlay-link'),
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.05, ease: 'expo.out' }
    );
  }
  document.getElementById('menu-close-btn')?.focus();
}

function closeMenuOverlay() {
  const overlay = document.getElementById('nav-overlay');
  const btn = document.getElementById('menu-open-btn');
  if (!overlay || !overlay.classList.contains('is-open')) return;
  overlay.classList.remove('is-open');
  overlay.hidden = true;
  btn?.setAttribute('aria-expanded', 'false');
  releaseNavFocus?.();
  lastNavTrigger?.focus();
}

function initModalsAndForms() {
  document.getElementById('menu-open-btn')?.addEventListener('click', openMenuOverlay);
  document.getElementById('menu-close-btn')?.addEventListener('click', closeMenuOverlay);

  const previewImg = document.getElementById('nav-preview-img');
  const previewCaption = document.getElementById('nav-preview-caption');
  document.getElementById('nav-links-list')?.addEventListener('pointerover', (e) => {
    const link = e.target.closest('.nav-overlay-link');
    if (!link || !previewImg) return;
    const imgKey = link.getAttribute('data-preview-img');
    if (ASSETS.images[imgKey]) {
      previewImg.closest('.media-frame')?.classList.remove('is-broken');
      previewImg.src = ASSETS.images[imgKey];
    }
    if (previewCaption) previewCaption.textContent = link.getAttribute('data-preview-label') || '';
  });

  // Case Study Modal with GSAP Flip
  const backdrop = document.getElementById('case-modal-backdrop');
  const panel = document.getElementById('case-modal-panel');
  let activeCard = null;
  let releaseCaseFocus = null;

  const closeCaseModal = () => {
    if (!backdrop || !backdrop.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.hidden = true;
    releaseCaseFocus?.();
    activeCard?.focus();
  };

  document.getElementById('cases-grid')?.addEventListener('click', (e) => {
    const card = e.target.closest('.case-card');
    if (!card || !backdrop || !panel) return;
    activeCard = card;
    const idx = Number(card.dataset.caseIdx);
    const item = CONTENT[currentLang].caseStudies[idx];
    if (!item) return;

    let state = null;
    if (!liteMode.active && window.Flip) {
      card.setAttribute('data-flip-id', 'active-case');
      state = window.Flip.getState(card);
      card.removeAttribute('data-flip-id');
      panel.setAttribute('data-flip-id', 'active-case');
    }

    document.getElementById('case-modal-tag').textContent = item.tag;
    document.getElementById('case-modal-title').textContent = item.title;
    document.getElementById('case-modal-metric').textContent = item.metric;
    document.getElementById('case-modal-blocks').innerHTML = `
      <div class="case-modal-block"><h5>PROBLEM</h5><p>${item.problem}</p></div>
      <div class="case-modal-block"><h5>ACTION</h5><p>${item.action}</p></div>
      <div class="case-modal-block"><h5>RESULT</h5><p>${item.result}</p></div>
    `;

    backdrop.hidden = false;
    backdrop.classList.add('is-open');
    releaseCaseFocus = trapFocus(backdrop);
    document.getElementById('case-modal-close')?.focus();

    if (state && window.Flip) {
      window.Flip.from(state, {
        targets: panel,
        duration: 0.55,
        ease: 'expo.out',
        scale: true,
        absolute: true
      });
    }
  });

  document.getElementById('case-modal-close')?.addEventListener('click', closeCaseModal);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCaseModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenuOverlay();
      closeCaseModal();
    }
  });

  // Contact form validation + direct email delivery (FormSubmit AJAX + mailto fallback)
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name');
    const email = document.getElementById('cf-email');
    const msg = document.getElementById('cf-message');
    const honey = document.getElementById('cf-honey');
    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMsg = document.getElementById('err-message');
    const status = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    errName.textContent = '';
    errEmail.textContent = '';
    errMsg.textContent = '';
    status.textContent = '';
    status.style.color = 'var(--green)';

    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const msgVal = msg.value.trim();

    let valid = true;
    if (!nameVal) { errName.textContent = 'Please enter your name.'; valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) { errEmail.textContent = 'Please enter a valid email.'; valid = false; }
    if (msgVal.length < 3) { errMsg.textContent = 'Please enter your message.'; valid = false; }
    if (!valid) return;

    const targetEmail = CONTENT.contactInfo.email;
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'TRANSMITTING...';
    }
    status.textContent = 'Sending message...';

    try {
      const resp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          message: msgVal,
          _subject: `Portfolio Inquiry from ${nameVal}`,
          _replyto: emailVal,
          _template: 'table',
          _captcha: 'false',
          _honey: honey ? honey.value : ''
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && (data.success === 'true' || data.success === true)) {
        status.textContent = `Message sent directly to ${targetEmail}!`;
        showToast('Message transmitted successfully.');
        form.reset();
      } else {
        const detail = typeof data.message === 'string' ? data.message : '';
        if (/activat/i.test(detail)) {
          status.textContent = `Activation email sent to ${targetEmail}. Open it once to confirm, then submissions arrive directly.`;
          showToast('Check your Gmail once to activate form delivery.');
        } else {
          throw new Error(detail || `HTTP ${resp.status}`);
        }
      }
    } catch (err) {
      status.style.color = 'var(--amber)';
      status.textContent = `Opening your mail app to send to ${targetEmail}...`;
      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
      const body = encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\nMessage:\n${msgVal}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });

  // CV placeholder handler
  document.getElementById('btn-cv')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Replace #btn-cv href with your hosted PDF resume path.');
  });

  // Back to top line launch
  document.getElementById('back-top-btn')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    btn.classList.add('is-launching');
    setTimeout(() => btn.classList.remove('is-launching'), 500);
    scrollToTarget('#top');
  });
}

/* =========================================================================
   BOOT SEQUENCE
========================================================================= */
window.addEventListener('DOMContentLoaded', async () => {
  document.documentElement.classList.remove('no-js');
  liteMode.detect();
  initMediaFallbacks();
  applyLanguage(currentLang, false);
  initTerminal();
  initStatusWidget();
  initModalsAndForms();
  palette.init();

  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('sound-toggle')?.addEventListener('click', () => soundEngine.toggle());

  await runPreloader();
  initScrollSystem();
  initCursor();
  webglController.init();
  initSectionsChoreography();
});
})();
