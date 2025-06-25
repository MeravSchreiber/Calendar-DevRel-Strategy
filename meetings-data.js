// DevRel Manager Onboarding Calendar Data
const rawMeetingsData = {
    "2025-08-03": [
        {
            title: "HR Orientation & Office Setup",
            type: "strategic",
            duration: "1.0h",
            participants: "HR representative, IT support",
            objectives: "Complete paperwork, intro to company policies and culture",
            outcome: "New hire formally onboarded (accounts, benefits) and comfortable with company basics"
        },
        {
            title: "CTO Welcome & Vision Sync",
            type: "strategic",
            duration: "1.0h",
            participants: "CTO (direct manager), DevRel Manager",
            objectives: "Introduction with CTO; overview of Lightricks' AI strategy and expectations for DevRel",
            outcome: "High-level alignment on company vision, DevRel role goals, and immediate priorities"
        }
    ],
    "2025-08-04": [
        {
            title: "Engineering Team Intro",
            type: "strategic",
            duration: "1.0h",
            participants: "VP Engineering, AI Research Lead, SDK Lead, DevRel",
            objectives: "Meet engineering leads; overview of product architecture and open-source model (LTXV-13B) tech stack",
            outcome: "Understanding of core engineering projects (AI model, SDK) and key contacts for technical guidance"
        },
        {
            title: "Product Team Intro & Demo",
            type: "strategic",
            duration: "1.0h",
            participants: "Head of Product, Product Managers (app & SDK), DevRel",
            objectives: "Product managers demo Lightricks products and roadmap for developer features",
            outcome: "Clarity on product roadmap and where developer community fits (upcoming SDK/API releases, open-source plans)"
        }
    ],
    "2025-08-05": [
        {
            title: "Marketing & Brand Alignment",
            type: "strategic",
            duration: "1.0h",
            participants: "Marketing Director, Brand Manager, DevRel",
            objectives: "Joint intro with Marketing and Brand teams on developer audience messaging and brand guidelines",
            outcome: "Agreement on developer messaging tone, branding for docs/community, and upcoming marketing campaigns involving developers"
        },
        {
            title: "Data & Analytics Introduction",
            type: "strategic",
            duration: "1.0h",
            participants: "Data Analyst/Engineer, DevRel",
            objectives: "Meet Data team to discuss tracking community metrics (SDK usage, forum activity)",
            outcome: "Initial plan for measuring DevRel success (KPIs, analytics tools for community engagement)"
        }
    ],
    "2025-08-06": [
        {
            title: "Legal Briefing (Open-Source & Community)",
            type: "strategic",
            duration: "1.0h",
            participants: "Legal Counsel, DevRel",
            objectives: "Overview of legal guidelines: open-source licenses, contributor license agreements (CLAs), content IP, moderation policies",
            outcome: "Clear understanding of legal constraints: open-source model license terms and community moderation do's/don'ts"
        }
    ],
    "2025-08-07": [
        {
            title: "AI Model Deep-Dive Session",
            type: "tactical",
            duration: "2.0h",
            participants: "AI Research Lead, ML Engineer, DevRel",
            objectives: "Engineering-led deep dive into LTXV-13B architecture and codebase (on GitHub/Hugging Face)",
            outcome: "Technical familiarity with LTXV-13B internals (model capabilities, how to run/fine-tune), preparing DevRel to support developer questions"
        },
        {
            title: "Week 1 Wrap-Up Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "CTO (or assigned mentor), DevRel",
            objectives: "Brief sync with CTO to recap week1 learnings and outline next week's focus",
            outcome: "Ensure any onboarding gaps are addressed; confirm Week 2 plan (start of recurring meetings and deeper project work)"
        }
    ],
    "2025-08-10": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "1:1 with CTO to update progress and adjust strategy",
            outcome: "Keep CTO aligned with DevRel progress; get guidance on any obstacles or strategic questions"
        },
        {
            title: "Community Platforms Planning",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, IT/DevOps (for setup), Community/Marketing rep",
            objectives: "Plan the developer community infrastructure (Discord server & forum setup strategy)",
            outcome: "Decision on community tools (e.g. Discord for chat, Discourse or Stack forum); tasks assigned for setup (bot config, SSO, etc.)"
        }
    ],
    "2025-08-11": [
        {
            title: "Weekly Product Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Head of Product, PMs, DevRel",
            objectives: "Ongoing check-in with product managers on developer-related product updates (SDK progress, API changes)",
            outcome: "Visibility into product changes affecting developers; ensure DevRel feedback is incorporated (developer POV)"
        },
        {
            title: "Developer Documentation Planning",
            type: "tactical",
            duration: "1.5h",
            participants: "Tech Writer, SDK Engineer, DevRel",
            objectives: "Outline the developer docs overhaul: identify needed guides for LTXV-13B model, SDK, API references",
            outcome: "Documentation plan drafted – sections, owners, and timelines for creating tutorials, API docs, and model readme updates"
        }
    ],
    "2025-08-12": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Content Marketing Manager, Social Media Manager, DevRel",
            objectives: "Check-in with marketing/content team on DevRel content needs (blogs, videos) and community launch messaging",
            outcome: "Alignment on content calendar and promo plans (e.g. blog release dates, social media for community launch)"
        },
        {
            title: "Moderation Policy Workshop",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Legal Counsel, HR or Community Manager",
            objectives: "Define community guidelines and moderation policy for forums/Discord",
            outcome: "Draft of Community Code of Conduct and moderation workflow (e.g. how to handle reports), ready for final approval"
        }
    ],
    "2025-08-13": [
        {
            title: "Weekly DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel Manager + any Developer Advocates/Community coordinators",
            objectives: "If there are other DevRel/Community team members, establish a weekly sync (status, share learnings)",
            outcome: "Team alignment on DevRel tasks; if no peers, repurpose this slot for focused work or skip"
        },
        {
            title: "SDK Onboarding Session",
            type: "tactical",
            duration: "1.5h",
            participants: "SDK Lead Engineer, DevRel",
            objectives: "Deep dive into Lightricks SDK: have engineers walk through SDK usage, example app integration, and setup",
            outcome: "Hands-on familiarity with SDK installation and usage, enabling DevRel to write how-to guides and support developers integrating Lightricks tech"
        }
    ],
    "2025-08-14": [
        {
            title: "Analytics & KPI Alignment",
            type: "strategic",
            duration: "1.0h",
            participants: "Data Analyst, DevRel",
            objectives: "Follow-up with Data team to set up tracking: define metrics and dashboards",
            outcome: "Concrete KPIs established for DevRel (with baseline metrics) and agreement on how to collect/report them going forward"
        },
        {
            title: "Documentation Outline Review",
            type: "tactical",
            duration: "1.0h",
            participants: "Tech Writer, Eng Lead, DevRel",
            objectives: "Review initial doc outlines or drafts from Tuesday's planning with engineering feedback",
            outcome: "Validation that documentation outlines are technically accurate and comprehensive; ready to proceed with full drafting"
        }
    ],

    "2025-08-18": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Coordination on any new SDK builds or API changes; prep for upcoming API review session",
            outcome: "No surprises on product side – DevRel is aware of all changes that need documentation or developer comms"
        },
        {
            title: "GitHub & Hugging Face Strategy",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, ML Engineer (repo maintainer), Open-Source Program Manager",
            objectives: "Plan open-source repo management and model hosting strategy",
            outcome: "Agreed approach for GitHub and Hugging Face presence to foster external contributions"
        }
    ],
    "2025-08-19": [
        {
            title: "Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Content Marketing, DevRel",
            objectives: "Check on upcoming content pieces. Ensure promotion plan is aligning with content creation progress",
            outcome: "Confirm schedule for first blog/video release and marketing support (graphics, social teasers)"
        },
        {
            title: "Content Brainstorm with Engineers",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Eng Leads (AI, SDK, App), Content Strategist",
            objectives: "Creative ideation session to generate technical content ideas (blog posts, demo apps, tutorial videos)",
            outcome: "List of priority content pieces and identification of engineer contributors for each"
        }
    ],
    "2025-08-20": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel Manager + DevRel peers",
            objectives: "Weekly team stand-up to review community-building progress",
            outcome: "Team awareness of each person's work (docs, content, platform setup); any internal blockers surfaced and addressed"
        },
        {
            title: "API Design Review",
            type: "tactical",
            duration: "1.5h",
            participants: "Backend/API Engineer, SDK Engineer, Product Manager, DevRel",
            objectives: "Collaborate with engineers to review developer-facing APIs for usability",
            outcome: "Action items to refine any API pain points so developers have a smooth experience using Lightricks APIs"
        }
    ],
    "2025-08-21": [
        {
            title: "Documentation & Content Follow-Up",
            type: "creative",
            duration: "1.0h",
            participants: "Tech Writer (docs), Engineer author of blog, DevRel",
            objectives: "Working session to check progress on docs and content",
            outcome: "Course-correction on content: any feedback incorporated early"
        }
    ],
    "2025-08-24": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Discuss draft community launch strategy before wider team review",
            outcome: "CTO greenlights the community launch approach (timeline, platforms, content) or provides final input"
        },
        {
            title: "Discord & Forum Setup",
            type: "tactical",
            duration: "1.5h",
            participants: "DevRel, IT/DevOps, Volunteer internal testers",
            objectives: "Working meeting to actually configure community tools",
            outcome: "Community platforms up and running internally. Ready for testing with a small group next week"
        }
    ],
    "2025-08-25": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Regular check-in (product updates, any last-minute features to accommodate for community launch)",
            outcome: "No unresolved product questions for community launch"
        },
        {
            title: "Community Launch Strategy Review",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, CTO, Product Lead, Marketing Lead, Support Lead",
            objectives: "Cross-functional meeting to finalize launch plan",
            outcome: "Unified agreement on launch date and plan. Everyone knows their role for a smooth launch"
        }
    ],
    "2025-08-26": [
        {
            title: "Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing/PR, DevRel",
            objectives: "Focus on launch communications: review draft blog announcement, press release, email copy",
            outcome: "Launch announcement content is finalized. Scheduling of blog and press release confirmed"
        }
    ],
    "2025-08-27": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Regular check-in. May adjust timing if DevRel attended conference sessions",
            outcome: "Internal alignment maintained during conference week"
        },
        {
            title: "Identify External Champions",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing Community Lead, Product Manager",
            objectives: "Internal discussion to finalize list of 'community champions'",
            outcome: "Shortlist of ~3–5 external 'Dev Champions' who are enthusiastic and reputable"
        }
    ],
    "2025-08-28": [
        {
            title: "First Developer Blog – Draft Review",
            type: "creative",
            duration: "1.0h",
            participants: "Engineer author, DevRel, Content Editor",
            objectives: "Review the full draft of the first major technical blog post",
            outcome: "Blog post is approved for publishing during launch. The post effectively educates and excites developers about Lightricks' AI model"
        },
        {
            title: "Internal Community Dry-Run",
            type: "tactical",
            duration: "2.0h",
            participants: "DevRel (facilitating), 5–10 internal testers",
            objectives: "Small group of internal staff log into the new Discord & forum for a half-day 'soft launch' test",
            outcome: "Bugs or UX issues in community platforms are identified and fixed before external launch"
        }
    ],
    "2025-08-31": [
        {
            title: "Community Support Plan Meeting",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Customer Support Lead, Engineering Liaison",
            objectives: "Coordinate with Support/QA team on how developer support will be handled post-launch",
            outcome: "Support readiness: Defined process for handling developer issues/questions"
        }
    ],
    "2025-09-01": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Quick touch-base; ensure no last-minute product changes affecting launch",
            outcome: "Product team is confident about launch timing and compatibility"
        },
        {
            title: "Content Review",
            type: "creative",
            duration: "1.0h",
            participants: "Content Team, DevRel",
            objectives: "Final review of blog posts and marketing content prepared for launch",
            outcome: "Content is final and ready to be promoted during launch week"
        }
    ],
    "2025-09-02": [
        {
            title: "Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing/Content, DevRel",
            objectives: "Final check before launch on marketing and content readiness",
            outcome: "Marketing and content teams confident and prepared for launch"
        },
        {
            title: "External Champions Final Sync",
            type: "external",
            duration: "0.5h",
            participants: "DevRel, External Champions",
            objectives: "Final briefing with external champions before community launch",
            outcome: "Champions are briefed on launch day activities and ready to help with initial engagement"
        }
    ],
    "2025-09-03": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Final team sync before launch week",
            outcome: "Team is aligned and ready for launch execution"
        },
        {
            title: "Infrastructure Final Check",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, IT/DevOps, QA",
            objectives: "Final technical check of all community infrastructure before launch",
            outcome: "Technical confidence that all systems are ready for launch day traffic"
        }
    ],
    "2025-09-04": [
        {
            title: "Launch Preparation Day",
            type: "strategic",
            duration: "4.0h",
            participants: "DevRel, Marketing, IT, Content Team",
            objectives: "Final preparation and staging for community launch on Monday",
            outcome: "Everything staged and ready for launch Monday morning"
        }
    ],
    "2025-09-07": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Brief check before event and launch",
            outcome: "All systems still 'Go' for launch. CTO and DevRel align on any talking points for Journey conference"
        },
        {
            title: "Journey Conference Prep",
            type: "strategic",
            duration: "0.5h",
            participants: "DevRel, Marketing/PR rep",
            objectives: "Touch base with Marketing/PR regarding Journey (Sep 9) logistics",
            outcome: "DevRel enters Journey well-prepared – knows which sessions or networking events to target"
        }
    ],
    "2025-09-08": [
        {
            title: "Journey 2025 Conference (Tel Aviv)",
            type: "external",
            duration: "8.0h",
            participants: "Tech industry leaders, investors, dev community; DevRel attending",
            objectives: "Attend the premier Israel high-tech conference focused on industry challenges and AI's future",
            outcome: "Valuable networking and visibility: DevRel connects with local AI developers and tech leaders"
        }
    ],
    "2025-09-09": [
        {
            title: "Post-Conference Debrief",
            type: "strategic",
            duration: "0.5h",
            participants: "DevRel, Marketing, Product",
            objectives: "Internal recap of Journey learnings and contacts",
            outcome: "List of follow-up actions from Journey. Ensures momentum from conference connections is not lost"
        },
        {
            title: "Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing/Content, DevRel",
            objectives: "Final sync before launch next week (moved up a day due to conference)",
            outcome: "Content and comms are 100% finalized"
        }
    ],
    "2025-09-10": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Ensure the DevRel team are synchronized one week out",
            outcome: "The team is mentally prepared for launch activities"
        },
        {
            title: "Community Platform Final QA",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, QA Engineer, External Champions",
            objectives: "Last test of Discord and forum with champions involved",
            outcome: "Confidence that the community platforms perform smoothly under real-use scenarios"
        }
    ],
    "2025-09-11": [
        {
            title: "External Champions Check-In",
            type: "external",
            duration: "0.5h",
            participants: "DevRel, External Champions",
            objectives: "Quick call or chat with external champions to address any questions",
            outcome: "Champions feel supported and excited. They are reminded of the launch date/time"
        },
        {
            title: "Final Launch Rehearsal",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing, IT (for any website updates)",
            objectives: "Internal dry-run of launch day: walk through the schedule",
            outcome: "Smooth coordination plan for launch day, reducing chance of any step being missed"
        }
    ],

    "2025-09-15": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Quick check; ensure product status is unchanged",
            outcome: "No conflicts between product updates and community launch"
        }
    ],
    "2025-09-16": [
        {
            title: "NVIDIA GTC 2025 Keynote (Virtual)",
            type: "external",
            duration: "1.0h",
            participants: "Global AI dev community; DevRel attending online",
            objectives: "Watch Jensen Huang's fall GTC keynote (live online) to catch announcements in AI hardware/software",
            outcome: "Up-to-date on industry state-of-art: new NVIDIA tools or libraries relevant to Lightricks developers"
        }
    ],
    "2025-09-17": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Short stand-up. Team shares observations from soft-launch participants",
            outcome: "The team addresses any feedback from early users. Everyone is mentally prepared for the upcoming public launch"
        }
    ],
    "2025-09-18": [
        {
            title: "Community Launch Readiness Check (All-Hands)",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Eng, IT, Marketing, Support, Legal",
            objectives: "Final full team meeting before launch day",
            outcome: "All stakeholders give a final 'thumbs up.' Everyone is set for launch after the weekend"
        }
    ],
    "2025-09-21": [
        {
            title: "Developer Community Launch Day",
            type: "external",
            duration: "8.0h",
            participants: "All developer community members (external); DevRel and team facilitating",
            objectives: "Launch! Make everything public in the morning: open the Discord server to all, publish the introductory blog post",
            outcome: "Successful launch execution: Community platforms go live without technical issues; initial wave of developers sign up"
        },
        {
            title: "Launch War-Room Standup",
            type: "tactical",
            duration: "0.5h",
            participants: "DevRel, Eng on-call, Support, Marketing",
            objectives: "Short, frequent check-ins with internal team to share status",
            outcome: "Quick problem resolution: if a link is broken or traffic spikes, it's immediately fixed"
        }
    ],
    "2025-09-22": [
        {
            title: "Community Feedback Sync",
            type: "tactical",
            duration: "0.5h",
            participants: "DevRel, Data Analyst (metrics), Support Rep",
            objectives: "Internal debrief after Day 1. Summarize user engagement",
            outcome: "Data-driven understanding of launch. Immediate action plan for any negative feedback"
        },
        {
            title: "AMA Planning",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, Marketing, CTO or Eng reps (for panel)",
            objectives: "Organize an 'Ask Me Anything' session or live Q&A for the new community",
            outcome: "Scheduled AMA event with confirmed participants. This will keep community members engaged"
        }
    ],
    "2025-09-23": [
        {
            title: "Nurture Key Community Threads",
            type: "external",
            duration: "4.0h",
            participants: "DevRel (in role as community manager)",
            objectives: "DevRel engages in the forum/Discord: responding to unanswered questions, highlighting cool user introductions",
            outcome: "Community feels active and welcoming. No question goes unanswered >24h"
        }
    ],
    "2025-09-24": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Post-launch weekly sync to share experiences from first few days",
            outcome: "Team agility: if workload is higher or different than expected, reassign roles accordingly"
        },
        {
            title: "Product/Eng Feedback Loop",
            type: "strategic",
            duration: "0.5h",
            participants: "DevRel, Product Manager, Eng Lead",
            objectives: "Quick meeting with product and engineering to relay community feedback",
            outcome: "The core product team is now plugged into the developer community's voice"
        }
    ],
    "2025-09-25": [
        {
            title: "Community Health Check (Cross-Functional)",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data, Support, Legal (if needed)",
            objectives: "Evaluate community health at end of first week: user growth, sentiment, technical stability",
            outcome: "All stakeholders agree community launch is on a positive trajectory"
        },
        {
            title: "Thank-You Roundtable & Next Steps",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, All supporting team reps",
            objectives: "Gather the broader team informally to express thanks for their support",
            outcome: "Team motivation sustained post-launch. Everyone understands this is an evolving program"
        }
    ],
    "2025-09-28": [
        {
            title: "Metrics Review & OKR Planning",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, CTO",
            objectives: "Dive into initial community metrics with the Data team compared against the goals set in Week1/2",
            outcome: "Clear understanding of community baseline. Preliminary Objectives for next quarter are outlined"
        },
        {
            title: "Product Integration Sync",
            type: "recurring",
            duration: "1.0h",
            participants: "Product team, DevRel",
            objectives: "Join the Product team's planning meeting to integrate community feedback into the roadmap",
            outcome: "DevRel is embedded in the product development cycle"
        }
    ],
    "2025-09-29": [
        {
            title: "Post-Launch Retro & Documentation",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, plus inviting feedback from Eng, Marketing, Support",
            objectives: "Internal retrospective on the onboarding period and launch execution",
            outcome: "Lessons learned are captured. This knowledge sharing will benefit continuous improvement"
        },
        {
            title: "Celebratory Team Outing",
            type: "external",
            duration: "2.0h",
            participants: "DevRel, Key team members (optional)",
            objectives: "End of quarter team social to celebrate the successful launch",
            outcome: "Strengthened camaraderie after achieving a major milestone together"
        }
    ]
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rawMeetingsData };
} else if (typeof window !== 'undefined') {
    window.rawMeetingsData = rawMeetingsData;
} 