"use client";

import React from "react";
import { Download, ExternalLink, Phone, MapPin, Mail } from "lucide-react";

const PDF_URL = "/docs/md-khalid-resume.pdf";

export const WordResumeViewer = React.memo(function WordResumeViewer() {
  return (
    <div className="flex flex-col h-full bg-[#F3F4F6] text-[#1E293B]">
      {/* Microsoft Word top document bar (matches reference Word window style) */}
      <div className="px-3 sm:px-4 py-2 bg-[#185ABD] text-white text-[12px] flex items-center justify-between gap-2 shrink-0 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-medium truncate">
            MD Khalid Resume.pdf — Saved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 text-white text-[11.5px] font-medium transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF</span>
          </a>
          <a
            href={PDF_URL}
            download="MD_Khalid_Resume.pdf"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white text-[#185ABD] hover:bg-slate-100 text-[11.5px] font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </a>
          <span className="hidden sm:inline opacity-80 ml-1">Microsoft Word</span>
        </div>
      </div>

      {/* Responsive multi-page Word document canvas */}
      <div className="flex-1 overflow-y-auto p-2.5 sm:p-5 flex flex-col items-center gap-4 sm:gap-6 select-text">
        {/* PAGE 1 */}
        <article className="w-full max-w-[760px] bg-white shadow-sm border border-slate-200 p-3 sm:p-6">
          <div className="border border-slate-700 p-4 sm:p-7 space-y-4">
            {/* Header */}
            <header className="text-center pb-3 border-b border-slate-400">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-[#1E293B]">
                MD KHALID
              </h1>
              <p className="mt-1 text-[13px] sm:text-[14px] font-medium tracking-[0.14em] text-slate-700 underline underline-offset-4">
                SENIOR IT EXECUTIVE
              </p>
            </header>

            {/* Contact strip */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-400 text-[12px] sm:text-[12.5px] text-slate-700">
              <a
                href="tel:+919102603030"
                className="inline-flex items-center gap-2 hover:text-[#185ABD] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0 text-slate-800" />
                <span>+91-9102603030</span>
              </a>
              <div className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-800" />
                <span>Gurgaon Sector 22 122015</span>
              </div>
              <a
                href="mailto:khalidengineer@outlook.com"
                className="inline-flex items-center gap-2 hover:text-[#185ABD] transition-colors underline break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-slate-800" />
                <span>khalidengineer@outlook.com</span>
              </a>
            </div>

            {/* About Me */}
            <section className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                <h2>ABOUT ME</h2>
                <span>5 + YEARS OF EXPERIENCE</span>
              </div>
              <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-slate-700">
                Dedicated Senior IT Executive with 5+ years of experience in IT
                support, technical troubleshooting, data visualization, and web
                dashboard development. Skilled in hardware &amp; software
                configuration, IT infrastructure, interactive dashboards, report
                automation, and delivering efficient technical solutions. Strong
                problem-solving, communication, and analytical skills with a
                focus on performance, reliability, operational efficiency, and
                user satisfaction.
              </p>
            </section>

            {/* Skills & Achievements */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h2 className="pb-1.5 mb-2.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                  IT SKILLS AND COMPETENCIES
                </h2>
                <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                  <li>Google Workspace Administration &amp; Support</li>
                  <li>Microsoft 365 Administrator</li>
                  <li>
                    Hardware troubleshooting (Desktop, Laptop, Printer,
                    Peripheral devices)
                  </li>
                  <li>
                    Remote support tools (AnyDesk, Ultra Viewer, TeamViewer,
                    Remote Desktop)
                  </li>
                  <li>Process Improvement &amp; Cost Optimization</li>
                  <li>MS Office, Outlook Troubleshooting</li>
                  <li>Data Visualization Web Dashboards</li>
                </ul>
              </div>

              <div>
                <h2 className="pb-1.5 mb-2.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                  ACHIEVEMENTS
                </h2>
                <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                  <li>
                    Managed IT infrastructure across 30+ outlets and 50+ cloud
                    kitchens.
                  </li>
                  <li>Supported new store IT deployment &amp; setups.</li>
                  <li>
                    Managed POS, EDC, CCTV, printers and network systems.
                  </li>
                  <li>Handled IT assets, vendors and procurement.</li>
                  <li>Supported Excel report and Web Dashboards.</li>
                  <li>Managed network and ISP troubleshooting.</li>
                  <li>
                    Performed system imaging, software installation, and
                    technical troubleshooting.
                  </li>
                </ul>
              </div>
            </section>

            {/* Certificates & Support Tools */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h2 className="pb-1.5 mb-2.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                  PROFESSIONAL CERTIFICATES
                </h2>
                <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                  <li>Data Analytic</li>
                  <li>CCTV Camera Installation</li>
                  <li>Google Workspace</li>
                  <li>Computer Hardware / Networking Course</li>
                  <li>Website Development</li>
                  <li>Microsoft 365 Administrator</li>
                </ul>
              </div>

              <div>
                <h2 className="pb-1.5 mb-2.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                  SUPPORT TOOLS &amp; CLOUD SYSTEMS
                </h2>
                <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                  <li>Ticketing Tools (Know Apps / Ticket Handle)</li>
                  <li>Power BI Reporting &amp; Dashboard Basics</li>
                  <li>IT Asset &amp; Inventory Management</li>
                  <li>Website Backend Handling</li>
                  <li>HTML, CSS, Bootstrap, JavaScript, PHP</li>
                  <li>GitHub Version Control</li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="space-y-2.5">
              <h2 className="pb-1.5 border-b border-slate-400 text-[12.5px] sm:text-[13px] font-bold tracking-wide text-[#1E293B]">
                EDUCATION
              </h2>
              <div className="space-y-2.5 text-[12px] sm:text-[12.5px] text-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-0.5 sm:gap-4">
                  <span className="font-bold text-[#1E293B]">2014</span>
                  <div>
                    <div className="font-bold text-[#1E293B]">10th ( Matric )</div>
                    <div className="text-slate-600">
                      MI Academy in Laheriasarai, Darbhanga
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-0.5 sm:gap-4">
                  <span className="font-bold text-[#1E293B]">2017 - 2019</span>
                  <div>
                    <div className="font-bold text-[#1E293B]">
                      ADHN (Advance Diploma in Hardware &amp; Networking)
                    </div>
                    <div className="text-slate-600">Computics Infosystem</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </article>

        {/* PAGE 2 */}
        <article className="w-full max-w-[760px] bg-white shadow-sm border border-slate-200 p-3 sm:p-6">
          <div className="border border-slate-700 p-4 sm:p-7 space-y-4">
            <h2 className="text-center pb-2.5 border-b border-slate-400 text-[13.5px] sm:text-[14.5px] font-bold tracking-wide text-[#1E293B]">
              PRIMARY IT EXPERIENCE
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] font-bold text-[#1E293B]">
              <span>SAMOSA PARTY FOODS PVT. LTD.</span>
              <span>21 NOV 2024 - TILL NOW</span>
            </div>

            <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-slate-700">
              Managed end-to-end IT infrastructure across 30+ dining outlets and
              50+ cloud kitchens, ensuring reliable technology operations.
              Installed, configured, and maintained laptops, printers, POS
              systems, EDC machines, DVR/CCTV systems, and DMB display screens.
              Planned CCTV layouts, optimized camera placement, configured
              surveillance systems, and resolved technical issues to ensure
              business continuity. Managed IT inventory, asset tracking, vendor
              coordination, product procurement, and cost negotiations. Deployed
              and supported technology solutions for new store launches,
              including POS, printers, payment terminals, and digital display
              systems, while ensuring smooth day-to-day operations and marketing
              display functionality.
            </p>

            <div className="text-[12px] sm:text-[12.5px] space-y-0.5 text-slate-700">
              <div>
                <strong className="text-[#1E293B]">Position:</strong> Senior IT
                Executive
              </div>
              <div>
                <strong className="text-[#1E293B]">Department Head:</strong> Mr.
                Ratnesh Thakur
              </div>
              <div>
                <strong className="text-[#1E293B]">Location:</strong> Udyog Vihar
                Phase-5, Gurugram, Haryana
              </div>
            </div>

            <ul className="list-disc pl-4 space-y-1.5 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
              <li>
                Managed end-to-end IT infrastructure across 30+ dining outlets
                and 50+ cloud kitchens, ensuring reliable technology operations.
              </li>
              <li>
                Installed, configured, and maintained desktops, laptops,
                printers, thermal printers, scanners, POS systems, EDC machines,
                DVR/CCTV systems, DMB display screens, and email accounts.
              </li>
              <li>
                Planned CCTV layouts, optimized camera placement, configured
                surveillance systems, managed Hikvision user access, and
                provided monitoring and troubleshooting support.
              </li>
              <li>
                Performed system imaging, software installation, updates,
                preventive maintenance, and technical troubleshooting to ensure
                maximum system uptime.
              </li>
              <li>
                Managed ESSL biometric attendance systems, employee data updates,
                report generation, and backup management.
              </li>
              <li>
                Maintained IT asset inventory, coordinated with vendors, handled
                product procurement, and negotiated pricing.
              </li>
              <li>
                Deployed and supported IT infrastructure for new store launches,
                including POS systems, payment terminals, printers, and digital
                display solutions.
              </li>
              <li>
                Created Excel-based reports, maintained business data, supported
                dashboard development, and assisted with data visualization and
                reporting for operational decision-making.
              </li>
              <li>
                Monitored network connectivity and coordinated with Internet
                Service Providers (ISPs) to resolve connectivity and bandwidth
                issues.
              </li>
              <li>
                Configured user accounts, email access, and system permissions
                while ensuring secure access to organizational resources.
              </li>
            </ul>
          </div>
        </article>

        {/* PAGE 3 */}
        <article className="w-full max-w-[760px] bg-white shadow-sm border border-slate-200 p-3 sm:p-6">
          <div className="border border-slate-700 p-4 sm:p-7 space-y-5">
            {/* Code Sparrow */}
            <section className="space-y-3 pb-4 border-b border-slate-400">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] font-bold text-[#1E293B]">
                <span>CODE SPARROW</span>
                <span>8 APRIL 2023 – 20 NOV 2024</span>
              </div>

              <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-slate-700">
                Provided IT support across multiple store locations, ensuring
                smooth operation of business-critical systems and technical
                infrastructure. Installed, configured, and maintained laptops,
                printers, DVR systems, and CCTV surveillance equipment.
                Diagnosed and resolved hardware and software issues, delivering
                timely end-user support with minimal downtime. Managed IT asset
                inventory, tracked stock levels, and coordinated with vendors
                for equipment procurement, maintenance, and replacement.
              </p>

              <div className="text-[12px] sm:text-[12.5px] space-y-0.5 text-slate-700">
                <div>
                  <strong className="text-[#1E293B]">Position:</strong> IT
                  Executive
                </div>
                <div>
                  <strong className="text-[#1E293B]">Department Head:</strong>{" "}
                  Mr. Akash Bhardwaj
                </div>
                <div>
                  <strong className="text-[#1E293B]">Location:</strong> District
                  Centre, Janakpuri, New Delhi-110058
                </div>
              </div>

              <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                <li>
                  Provided IT support across multiple store locations, ensuring
                  smooth day-to-day technology operations.
                </li>
                <li>
                  Installed, configured, and maintained desktops, laptops,
                  printers, DVR systems, CCTV surveillance, and peripheral
                  devices.
                </li>
                <li>
                  Diagnosed and resolved hardware, software, and basic network
                  issues to minimize downtime and improve system reliability.
                </li>
              </ul>
            </section>

            {/* Neha Health Care */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] font-bold text-[#1E293B]">
                <span>NEHA HEALTH CARE</span>
                <span>NOV 2020 – APRIL 2023</span>
              </div>

              <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-slate-700">
                Responsible for handling and supporting organizational software
                and data-related activities to ensure smooth daily operations.
                Managed billing software, resolved basic system errors, and
                ensured accurate transaction records. Maintained and updated data
                entries, generated routine reports, and coordinated with
                departments for information accuracy. Provided basic technical
                support for computers and printers when required to avoid
                workflow disruption.
              </p>

              <div className="text-[12px] sm:text-[12.5px] space-y-0.5 text-slate-700">
                <div>
                  <strong className="text-[#1E293B]">Position:</strong> IT
                  Executive
                </div>
                <div>
                  <strong className="text-[#1E293B]">Department Head:</strong>{" "}
                  Mr. Khurshid Alam
                </div>
                <div>
                  <strong className="text-[#1E293B]">Location:</strong> Darbhanga
                  Bihar Allalpatti
                </div>
              </div>

              <ul className="list-disc pl-4 space-y-1 text-[12px] sm:text-[12.5px] leading-snug text-slate-700">
                <li>
                  Managed billing software and business applications to ensure
                  smooth daily operations and accurate transaction processing.
                </li>
                <li>
                  Maintained, verified, and updated business data while ensuring
                  data accuracy, consistency, and record integrity.
                </li>
                <li>
                  Generated daily, weekly, and monthly operational reports using
                  Microsoft Excel and internal software.
                </li>
                <li>
                  Coordinated with cross-functional teams to resolve data
                  discrepancies and improve reporting accuracy.
                </li>
                <li>
                  Diagnosed and resolved basic software, hardware, printer, and
                  user-related technical issues to minimize workflow disruption.
                </li>
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
});
