export const profile = {
  name: "Sandeep Satapathy",
  firstName: "Sandeep",
  lastName: "Satapathy",
  initials: "SS",
  title: "Sr Manager, Cloud Operations",
  company: "ServiceNow",
  location: "San Diego, California",
  email: "sandeep.satapathy2010@gmail.com",
  linkedin: "https://www.linkedin.com/in/sandeep-satapathy-816b6444",
  yearsExperience: "16+",
  summary:
    "Cloud operations leader with a database engineering core. Sixteen years of keeping mission-critical platforms available — from Oracle RAC floors in Kolkata to SWAT command and cloud operations leadership at ServiceNow.",
  about: [
    "I lead Cloud Operations at ServiceNow, where availability, incident command, and operational discipline are the product. My path into that seat started on the database floor: installing, tuning, recovering, and hardening Oracle, MySQL, and MariaDB systems that businesses could not afford to lose.",
    "That foundation still shapes how I operate. I think in recovery paths, blast radius, and the quiet work that keeps production boring. Over time the work widened — Linux and storage, VMware, AWS migrations, Terraform, and the human systems around incident response. Today I manage the teams and the tempo required to keep a global cloud platform steady.",
    "I am based in San Diego. I work in English, Hindi, and Odia. I hold AWS Solutions Architect and Developer associate certifications, ITIL Foundation, and leadership credentials focused on AI and operating principles.",
  ],
  focus: [
    {
      label: "Cloud operations",
      detail:
        "Leading production operations for a global SaaS platform: reliability, escalation, and the operating rhythm that keeps customer environments available.",
    },
    {
      label: "Database engineering",
      detail:
        "Oracle, MySQL, and MariaDB across RAC, ASM, Data Guard, RMAN, performance tuning, patching, and recovery under pressure.",
    },
    {
      label: "Cloud migration",
      detail:
        "AWS landing zones, RDS, DMS, EC2, IAM, and Terraform-backed infrastructure for moving databases and applications off premises.",
    },
    {
      label: "Incident leadership",
      detail:
        "SWAT engineering and management: high-severity response, cross-team coordination, and the discipline of ITIL incident, change, and release.",
    },
  ],
  skills: {
    leadership: ["Scrum", "Cloud Operations", "SWAT Command", "ITIL", "Leadership with AI"],
    platforms: ["ServiceNow", "AWS", "VMware", "Linux / Unix", "Terraform"],
    data: ["Oracle", "MySQL", "MariaDB", "RAC / ASM", "Data Guard", "RMAN"],
    aws: ["RDS", "DMS", "EC2", "Lambda", "S3", "IAM", "CloudWatch", "SNS"],
  },
  certifications: [
    "AWS Certified Solutions Architect — Associate",
    "AWS Certified Developer — Associate",
    "Leadership with AI",
    "ITIL Foundation",
    "Leadership Principles",
  ],
  languages: [
    { name: "English", level: "Full professional" },
    { name: "Hindi", level: "Full professional" },
    { name: "Odia", level: "Full professional" },
  ],
  education: {
    school: "Institute of Technical Education and Research, Bhubaneswar",
    degree: "Bachelor of Technology, Computer Science",
    years: "2006 — 2010",
  },
  stats: [
    { value: "16+", label: "Years in production systems" },
    { value: "08+", label: "Years at ServiceNow" },
    { value: "05", label: "AWS & leadership credentials" },
    { value: "03", label: "Professional languages" },
  ],
} as const;

export const journey = [
  {
    id: "servicenow-srm",
    period: "Mar 2023 — Present",
    year: "2023",
    role: "Sr Manager, Cloud Operations",
    org: "ServiceNow",
    location: "San Diego Metropolitan Area",
    chapter: "Leadership",
    summary:
      "Leading cloud operations for a global enterprise platform. The work is reliability at scale: operating cadence, escalation quality, and teams that can hold production steady under load.",
    highlights: [
      "Own cloud operations leadership for ServiceNow production environments.",
      "Set the operating standard for availability, incident command, and cross-functional response.",
      "Carry forward a SWAT background into management: speed, clarity, and recovery discipline.",
    ],
  },
  {
    id: "servicenow-mgr",
    period: "Jul 2020 — Feb 2023",
    year: "2020",
    role: "Manager, SWAT Cloud Operations",
    org: "ServiceNow",
    location: "San Diego Metropolitan Area",
    chapter: "Command",
    summary:
      "Moved from staff engineering into management of the SWAT function. Built the bridge between deep technical response and the people system required to sustain it.",
    highlights: [
      "Managed SWAT cloud operations through high-severity production events.",
      "Translated database and infrastructure depth into team leadership and escalation design.",
      "Kept incident response aligned with ITIL change, release, and communication practice.",
    ],
  },
  {
    id: "servicenow-staff",
    period: "Feb 2020 — Jun 2020",
    year: "2020",
    role: "Staff SWAT Database Engineer",
    org: "ServiceNow",
    location: "San Diego, California",
    chapter: "Depth",
    summary:
      "A concentrated staff chapter on the hardest database problems in the SWAT queue — the work that sits between platform engineering and customer impact.",
    highlights: [
      "Handled escalated database incidents requiring senior technical judgment.",
      "Applied years of Oracle, MySQL, and recovery practice to cloud-hosted production systems.",
    ],
  },
  {
    id: "servicenow-sse",
    period: "May 2018 — Feb 2020",
    year: "2018",
    role: "Senior SWAT Engineer",
    org: "ServiceNow",
    location: "San Diego, California",
    chapter: "Response",
    summary:
      "Joined ServiceNow as a Senior Cloud Operations Engineer and Senior SWAT Engineer. The mandate: restore service quickly, find the real cause, and leave the platform stronger.",
    highlights: [
      "Operated on the front line of cloud operations and high-severity response.",
      "Brought enterprise database and infrastructure experience into a SaaS operating model.",
    ],
  },
  {
    id: "cognizant",
    period: "Mar 2017 — May 2018",
    year: "2017",
    role: "Cloud Infrastructure and Database Admin",
    org: "Cognizant",
    location: "Orlando, Florida · Walt Disney Parks and Resorts",
    chapter: "Cloud",
    summary:
      "Cloud infrastructure and database administration for Walt Disney Parks and Resorts. AWS migrations, Terraform provisioning, and automation around the estate.",
    highlights: [
      "Worked across AWS DMS, RDS, Lambda, EC2, CloudWatch, SNS, S3, and IAM.",
      "Provisioned database, server, and VPC infrastructure with Terraform.",
      "Wrote Python and shell automation to monitor EC2 and DMS errors and notify through SNS.",
      "Migrated database and application servers from on-premises using SMS, AMI, and EC2.",
      "Administered VMware environments: vCenter, guest VMs, cloning, datastores, and VLANs.",
      "Installed MySQL, MariaDB, and Oracle on AWS EC2; managed VxVM and LVM filesystems.",
    ],
  },
  {
    id: "tcs-bestbuy",
    period: "Mar 2014 — Mar 2017",
    year: "2014",
    role: "Senior Oracle Database Administrator",
    org: "Tata Consultancy Services",
    location: "Greater Minneapolis–St. Paul · Best Buy",
    chapter: "Enterprise",
    summary:
      "Senior Oracle DBA for Best Buy. Performance, high availability, storage migration, and the first serious stretch of AWS work alongside a large retail estate.",
    highlights: [
      "Tuned Oracle estates with Enterprise Manager, SPM, SQLT, Statspack, and SQL Tuning Advisor.",
      "Built and maintained RAC and standby databases, Data Guard, and DG Broker.",
      "Completed SAN migration of multiple production databases, cutting cost and improving I/O.",
      "Recovered data lost to human error using Oracle Flashback.",
      "Applied quarterly PSUs across database, cluster, and OEM.",
      "Supported AWS migration patterns: DMS, RDS, Terraform, and on-prem to cloud moves.",
    ],
  },
  {
    id: "tcs-kolkata",
    period: "Aug 2010 — Feb 2014",
    year: "2010",
    role: "Linux and Database Administrator",
    org: "Tata Consultancy Services",
    location: "Greater Kolkata Area",
    chapter: "Foundation",
    summary:
      "The start: Oracle 10g and 11g on Unix and Linux, RAC and ASM, 24×7 support, and the habits of a production DBA — backups, patching, security, and recovery.",
    highlights: [
      "Installed, maintained, and troubleshot Oracle on RAC/ASM in Unix and Linux environments.",
      "Implemented SOX-aligned operational controls: patching, parameters, upgrades, and migrations.",
      "Ran day-to-day administration: monitoring, backups, space, RMAN, and standby databases.",
      "Performed point-in-time recovery and OLTP performance analysis.",
      "Enforced database security through roles, privileges, and resource management.",
      "Followed ITIL incident, release, and change processes for business-critical applications.",
    ],
  },
] as const;

export const portfolio = [
  {
    slug: "cloud-operations-command",
    index: "01",
    title: "Cloud Operations Command",
    category: "Leadership · Reliability",
    status: "Forthcoming",
    summary:
      "How a cloud operations organization holds a global SaaS platform: cadence, escalation, and the management system behind availability.",
    intent:
      "A future case study on operating rhythm, incident command, and the leadership practices used to keep production calm at scale.",
  },
  {
    slug: "swat-incident-leadership",
    index: "02",
    title: "SWAT Incident Leadership",
    category: "Response · Operations",
    status: "Forthcoming",
    summary:
      "High-severity response as a craft: from staff engineering on the hardest tickets to managing the SWAT function itself.",
    intent:
      "A future write-up on restoration speed, technical judgment under pressure, and the handoff from engineer to manager.",
  },
  {
    slug: "database-reliability",
    index: "03",
    title: "Database Reliability Practice",
    category: "Oracle · MySQL · MariaDB",
    status: "Forthcoming",
    summary:
      "Sixteen years of database work distilled: RAC, recovery, tuning, patching, and the standards that keep data platforms trustworthy.",
    intent:
      "A future technical portfolio covering high availability, performance, and recovery patterns across Oracle and open-source databases.",
  },
  {
    slug: "enterprise-cloud-migration",
    index: "04",
    title: "Enterprise Cloud Migration",
    category: "AWS · Terraform · Cutover",
    status: "Forthcoming",
    summary:
      "Moving databases and applications from on-premises estates to AWS — landing zones, DMS, RDS, and the operational work after go-live.",
    intent:
      "A future case study on migration design, infrastructure as code, and the operational handover that makes a cutover durable.",
  },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/twin", label: "Twin" },
] as const;
