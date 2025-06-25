// DevRel Manager Onboarding Calendar Data
const rawMeetingsData = {
    "2025-08-01": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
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
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Brief sync to recap week1 learnings and outline next week's focus",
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
        },
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-08-22": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-08-29": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-09-05": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-09-12": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-09-19": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    "2025-09-26": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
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
    ],
    
    // OCTOBER 2025 - Content & Initial Engagement (Month 3-4 tactical focus)
    "2025-09-30": [
        {
            title: "Content Pipeline Strategy Session",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Content Team, Technical Writers",
            objectives: "Plan October content calendar focusing on 'Fine-Tuning LTX Video' and 'ComfyUI integration' blog posts per tactical plan",
            outcome: "October content roadmap aligned with Month 3-4 focus on consistent content output"
        },
        {
            title: "Podcast Research & Outreach Planning",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Marketing Research, Content Strategy",
            objectives: "Research and create initial shortlist of 15 gen-AI podcasts ranked by reach & relevance",
            outcome: "Strategic podcast outreach foundation established for content engagement"
        }
    ],
    "2025-10-01": [
        {
            title: "Lightning Talk Preparation Workshop",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Engineering Team Leads",
            objectives: "Prepare internal advocates for short lightning talks at local meetups as part of initial internal advocacy strategy",
            outcome: "Internal engineers ready to deliver community presentations supporting Month 3-4 advocacy goals"
        },
        {
            title: "Creator Collaboration Strategy Planning",
            type: "strategic",
            duration: "0.75h",
            participants: "DevRel, Social Media Team, Brand Manager",
            objectives: "Plan 'Creator to Coder' challenge launch and TikTok/Instagram Reels engagement campaigns",
            outcome: "Creator collaboration framework established aligned with Month 3-4 engagement objectives"
        }
    ],
    "2025-10-02": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "October kickoff review and Month 3-4 tactical alignment confirmation",
            outcome: "Strategic alignment on content & engagement priorities for October established"
        },
        {
            title: "AI MythBusters Blog Series Planning",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Technical Writers, AI Research Team",
            objectives: "Plan 'AI MythBusters' series debunking common misconceptions in generative video per tactical plan",
            outcome: "Technical blog series framework established with research backing and editorial timeline"
        }
    ],
    "2025-10-03": [
        {
            title: "Community Platform Enhancement",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Community Manager, UX Designer",
            objectives: "Optimize Discord and forum platforms for increased engagement supporting Month 3-4 community focus",
            outcome: "Community platforms enhanced and ready for scaled engagement initiatives"
        },
        {
            title: "Local Meetup Strategy & Venue Planning",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Event Coordinator, Local Venue Contacts",
            objectives: "Finalize Tel Aviv meetup strategy and venue shortlist to support community engagement goals",
            outcome: "November meetup foundation established with venue options and engagement strategy"
        }
    ],  
    "2025-10-12": [
        {
            title: "Creator → Coder Challenge Kick-off",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing, Video PM",
            objectives: "Define rules, prizes, timeline for first creator challenge",
            outcome: "Challenge framework established with clear participation incentives"
        },
        {
            title: "Technion CS Faculty MoU Kick-off",
            type: "university",
            duration: "0.75h",
            participants: "DevRel, Technion Faculty, Legal",
            objectives: "Draft joint research grant outline",
            outcome: "University research partnership framework established"
        },
        {
            title: "Creator→Coder Challenge Asset Review",
            type: "creative",
            duration: "0.75h",
            participants: "DevRel, Graphic Designer, Marketing",
            objectives: "Approve promo visuals & challenge landing-page copy",
            outcome: "Challenge assets approved and ready for launch"
        },
        {
            title: "Podcast Host Outreach Sprint #2",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Content Team, International Relations",
            objectives: "Send pitches to EU-based podcast list",
            outcome: "European podcast outreach campaign launched"
        },
        {
            title: "Mobile AI Podcast Preparation",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, Mobile Lead, Content Producer",
            objectives: "Prepare mobile engineering team member for podcast segment on Photoleap AI features",
            outcome: "Mobile lead prepared for podcast appearance with clear messaging on AI innovations"
        }
    ],
    "2025-10-13": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Product updates and developer impact assessment",
            outcome: "Developer-facing features properly communicated"
        },
        {
            title: "API Usage Analytics Review",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data Team, Backend Engineers",
            objectives: "Analyze API usage patterns and identify optimization opportunities",
            outcome: "Data-driven insights for API improvements and documentation"
        }
    ],
    "2025-10-14": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "Content calendar coordination and campaign updates",
            outcome: "Aligned content strategy and promotional timeline"
        },
        {
            title: "TikTok / Reels Campaign Creative",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Social Lead, Brand",
            objectives: "Brainstorm 'Creator to Coder' video-first campaign",
            outcome: "Creative concepts and production timeline for social campaign"
        }
    ],
    "2025-10-15": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Team coordination and weekly progress review",
            outcome: "Team alignment and cross-project coordination"
        },
        {
            title: "Tech Blog Editorial Workshop",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Tech Writer, AI Engineers",
            objectives: "Finalize outlines for: LoRA Fine-tune, ComfyUI, AI-MythBusters posts",
            outcome: "Editorial calendar with technical content pipeline"
        }
    ],
    "2025-10-16": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "End-of-week review and next week planning",
            outcome: "Strategic alignment and priority setting"
        },
        {
            title: "Developer Forum Engagement Review",
            type: "external",
            duration: "1.0h",
            participants: "DevRel, Community Champions",
            objectives: "Review forum activity and identify engagement opportunities",
            outcome: "Enhanced community interaction and support quality"
        }
    ],
    "2025-10-19": [
                {
            title: "CFP Prep – AI Summit NY",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, CTO",
            objectives: "Draft talk abstract; select speaker; submit by Nov 3 deadline",
            outcome: "Conference proposal submitted with compelling technical content"
        },
        {
            title: "Content Performance Analysis",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Content Analytics, Marketing",
            objectives: "Analyze October content performance and engagement metrics",
            outcome: "Data-driven insights for content optimization and strategy refinement"
        }
    ],
    "2025-10-20": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Strategic review and conference planning alignment",
            outcome: "Executive support for upcoming conference activities"
        },
        {
            title: "Developer Success Metrics Review",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, Product Manager",
            objectives: "Analyze developer engagement and success patterns",
            outcome: "Data-driven insights for improving developer experience"
        }
    ],
    "2025-10-21": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Product roadmap updates and developer impact review",
            outcome: "Aligned product messaging and documentation strategy"
        },
        {
            title: "Open Source Contribution Strategy",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Engineering Leads, Open Source PM",
            objectives: "Plan strategy for encouraging external contributions",
            outcome: "Framework for managing and promoting open source contributions"
        }
    ],
    "2025-10-22": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "Content performance review and upcoming campaign planning",
            outcome: "Optimized content strategy based on performance data"
        },
        {
            title: "Developer Tools Evaluation",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Engineering Tools Team",
            objectives: "Evaluate and improve developer tooling and SDK experience",
            outcome: "Enhanced developer productivity and satisfaction"
        }
    ],
    "2025-10-23": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Weekly coordination and cross-project alignment",
            outcome: "Team efficiency and project coordination improved"
        },
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "End-of-week strategic review and planning",
            outcome: "Clear priorities and strategic direction for next week"
        }
    ],
    "2025-10-30": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Month-end strategic review and November preparation",
            outcome: "October achievements summarized and November priorities set"
        },
        {
            title: "November Content Planning",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Content Team, Engineering SMEs",
            objectives: "Plan November content focusing on community growth and advocacy initiatives",
            outcome: "November content calendar aligned with Month 4 tactical objectives"
        }
    ],
    "2025-10-31": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    
    // DECEMBER 2025 - Hackathon & Ethical-AI Campaign
    "2025-12-01": [
        {
            title: "Content Editorial Stand-up",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel, Content Manager",
            objectives: "Weekly content planning and year-end content strategy",
            outcome: "December content calendar finalized"
        },
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "December strategic initiatives and year-end review planning",
            outcome: "Q4 wrap-up strategy and 2026 planning initiated"
        }
    ],
    "2025-12-02": [
        {
            title: "Ethical-AI Campaign Review",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Brand, Legal",
            objectives: "Approve visuals & case-studies for #EthicalAI social push",
            outcome: "Ethical AI campaign ready for launch with legal approval"
        },
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Year-end product updates and 2026 roadmap preview",
            outcome: "Developer community prepared for upcoming product changes"
        }
    ],
    "2025-12-03": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "Year-end campaign coordination and holiday content planning",
            outcome: "Holiday marketing strategy aligned with developer engagement"
        },
        {
            title: "2026 Content Strategy Planning",
            type: "strategic",
            duration: "1.5h",
            participants: "DevRel, Content Strategy, Engineering Leads",
            objectives: "Plan major content themes and technical topics for 2026",
            outcome: "2026 content roadmap with quarterly themes established"
        }
    ],
    "2025-12-04": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Year-end team coordination and retrospective planning",
            outcome: "Team ready for year-end initiatives and 2026 planning"
        },
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly review and hackathon preparation status",
            outcome: "Hackathon readiness confirmed and strategic alignment maintained"
        }
    ],
    "2025-12-05": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-12-12": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-12-19": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-12-26": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-12-14": [
        {
            title: "LTX Hackathon Kick-off",
            type: "external",
            duration: "1.0h",
            participants: "DevRel, Community Champions, Participants",
            objectives: "Launch 2-week hackathon: reveal challenges, prizes, start build period",
            outcome: "Hackathon successfully launched with strong community participation"
        },
        {
            title: "Kernel Optimization Article Review",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, Video Backend Engineer, Technical Writer",
            objectives: "Review kernel-optimization article draft for technical accuracy",
            outcome: "Technical article improved with backend engineering insights and ready for publication"
        }
    ],
    "2025-12-15": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Hackathon progress review and year-end strategic planning",
            outcome: "Executive support for hackathon and 2026 strategic direction"
        },
        {
            title: "Conference Coverage Retro",
            type: "tactical",
            duration: "0.5h",
            participants: "DevRel, Social Lead",
            objectives: "Review live-coverage metrics from AI Summit NY",
            outcome: "Conference engagement strategy optimized for future events"
        }
    ],
    "2025-12-28": [
        {
            title: "Hackathon Mid-point Office Hours",
            type: "external",
            duration: "1.0h",
            participants: "DevRel, Engineering Mentors, Participants",
            objectives: "Discord support: unblock teams, spur momentum",
            outcome: "Hackathon teams re-energized and technical blockers resolved"
        },
        {
            title: "Year-End Community Health Check",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, Community Team",
            objectives: "Comprehensive review of 2025 community growth and engagement",
            outcome: "2025 performance documented and 2026 goals established"
        }
    ],
    
    // JANUARY 2026 - Showcase & OSS Momentum
    "2026-01-05": [
        {
            title: "TAU Internship Interviews (round-robin)",
            type: "university",
            duration: "0.75h",
            participants: "DevRel, HR, Engineering Managers",
            objectives: "Screen 6 candidates for Feb start",
            outcome: "Qualified intern candidates selected for 2026 program"
        },
        {
            title: "Content Editorial Stand-up",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel, Content Manager",
            objectives: "2026 content kickoff and Q1 planning",
            outcome: "January content priorities and 2026 strategic themes established"
        },
        {
            title: "TikTok Reel Storyboard Review – Collab #2",
            type: "influencer",
            duration: "0.75h",
            participants: "DevRel, Creative Director, TikTok Creator",
            objectives: "Approve script for 'Facetune AI secrets' reel",
            outcome: "Second influencer collaboration content approved for production"
        },
        {
            title: "Lightning-Talk Rehearsal",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, volunteer engineers",
            objectives: "First-Sunday monthly: prep talks for Q1 meetups",
            outcome: "Q1 technical presentations ready for community events"
        },
        {
            title: "Post-Holiday Community Pulse Check",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Community Manager, Data Analyst",
            objectives: "Review Discord stats after break; set January goals",
            outcome: "Community engagement strategy refined for new year"
        },
        {
            title: "Hackathon Prize Fulfilment Sync",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Operations, Shipping Coordinator",
            objectives: "Coordinate shipping GPU & swag to winners",
            outcome: "Hackathon prizes distributed to winners efficiently"
        },
        {
            title: "Podcast Host Outreach Sprint #5",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Content Strategy, Podcast Network Contacts",
            objectives: "Pitch Feb recordings (focus on Creator Economy pods)",
            outcome: "Q1 podcast pipeline established with creator-focused content"
        }
    ],
    "2026-01-06": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "2026 product roadmap alignment and Q1 developer initiatives",
            outcome: "Developer community prepared for 2026 product evolution"
        },
        {
            title: "2026 Strategic Planning Session",
            type: "strategic",
            duration: "2.0h",
            participants: "DevRel, CTO, Engineering Leads, Product Team",
            objectives: "Comprehensive 2026 DevRel strategy and goal setting",
            outcome: "2026 DevRel roadmap with clear OKRs and success metrics"
        }
    ],
    "2026-01-07": [
        {
            title: "Open-Source Impact Content Sync",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, Designer",
            objectives: "Plan infographic & short reel on GitHub/HF growth",
            outcome: "Compelling content showcasing open source community impact"
        },
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "2026 integrated marketing strategy and content coordination",
            outcome: "Unified 2026 marketing approach with developer focus"
        }
    ],
    "2026-01-08": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "2026 team goals and quarterly milestone planning",
            outcome: "Team aligned on 2026 objectives and success metrics"
        },
        {
            title: "Developer Experience Audit",
            type: "tactical",
            duration: "1.5h",
            participants: "DevRel, UX Research, Engineering Teams",
            objectives: "Comprehensive review of developer journey and pain points",
            outcome: "2026 developer experience improvement roadmap"
        }
    ],
    "2026-01-09": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "First week of 2026 review and strategic alignment confirmation",
            outcome: "2026 strategic direction confirmed and immediate priorities set"
        },
        {
            title: "Community Champion Program Review",
            type: "external",
            duration: "1.0h",
            participants: "DevRel, Community Champions, Developer Advocates",
            objectives: "Evaluate 2025 champion program and plan 2026 expansion",
            outcome: "Enhanced community champion program for broader developer reach"
        }
    ],
    "2026-01-02": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2026-01-16": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2026-01-23": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2026-01-30": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2026-01-25": [
        {
            title: "Hackathon Winner Showcase",
            type: "external",
            duration: "1.0h",
            participants: "DevRel, Judges, Participants, Community",
            objectives: "Present top projects; publish recap blog & video",
            outcome: "Successful hackathon conclusion with community celebration and content"
        },
        {
            title: "Q1 Milestone Planning",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Engineering Leads, Product Managers",
            objectives: "Detailed Q1 2026 execution planning and milestone setting",
            outcome: "Clear Q1 roadmap with measurable deliverables and timelines"
        }
    ],
    "2026-01-27": [
        {
            title: "Q1 Content Roadmap Planning",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Content/Marketing, Product",
            objectives: "Lock Feb–Mar blog/video topics, assign authors",
            outcome: "Q1 content calendar finalized with clear ownership and deadlines"
        },
        {
            title: "2026 Conference Strategy Session",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing, CTO",
            objectives: "Plan 2026 conference participation, speaking, and sponsorship strategy",
            outcome: "2026 conference roadmap with budget and resource allocation"
        }
    ],
    
    // NOVEMBER 2025 - Content Roll-out & AMA Engagement
    "2025-11-02": [
        {
            title: "Ben-Gurion Univ Internship Planning",
            type: "university",
            duration: "0.75h",
            participants: "DevRel, BGU Career Services, HR",
            objectives: "Reserve 3 winter-term intern slots",
            outcome: "University internship program established with clear pipeline"
        },
        {
            title: "Content Editorial Stand-up",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel, Content Manager",
            objectives: "Weekly content planning and pipeline review",
            outcome: "Content priorities and deliverables aligned"
        },
        {
            title: "Meetup Talk Dry-Run – Speaker #1",
            type: "creative",
            duration: "0.75h",
            participants: "DevRel, Guest Speaker, Event Producer",
            objectives: "Rehearse lightning talk, give feedback",
            outcome: "Speaker prepared with polished presentation"
        },
        {
            title: "Podcast Recording – 'Practical AI'",
            type: "external",
            duration: "0.75h",
            participants: "DevRel, Practical AI Host, Audio Engineer",
            objectives: "Record 30-min episode on ethical data",
            outcome: "High-quality podcast content created on ethical AI practices"
        },
        {
            title: "Hackathon Mentor Roster Call",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Engineering Mentors, Event Coordinator",
            objectives: "Confirm 8 mentors; schedule office-hours slots",
            outcome: "Hackathon mentorship structure established and scheduled"
        },
        {
            title: "ComfyUI SDK Integration Review",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, SDK Engineer, Technical Writer",
            objectives: "Review JS SDK examples for ComfyUI integration guide",
            outcome: "SDK documentation enhanced with practical ComfyUI integration examples"
        }
    ],
    "2025-11-03": [
        {
            title: "AWS Activate Credits Sync",
            type: "startup",
            duration: "0.75h",
            participants: "DevRel, AWS Partner Manager, Finance",
            objectives: "Confirm $100k credit bundle for hackathon prizes",
            outcome: "Cloud credits secured for developer incentives"
        },
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Strategic alignment and November initiatives review",
            outcome: "Executive alignment on DevRel priorities and resource allocation"
        },
        {
            title: "Podcast Editing Review (Rough Cut)",
            type: "creative",
            duration: "0.75h",
            participants: "DevRel, Audio Editor, Content Quality Manager",
            objectives: "Mark edits / sound fixes before final mix",
            outcome: "Podcast quality assured and ready for final production"
        },
        {
            title: "Community Growth Analysis",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, Community Manager",
            objectives: "Analyze community growth patterns and engagement metrics",
            outcome: "Data-driven community strategy adjustments"
        },
        {
            title: "Community Metrics Deep-Dive (Oct)",
            type: "strategic",
            duration: "0.75h",
            participants: "DevRel, Data Analyst, Community Manager",
            objectives: "Analyse DAU/MAU, churn; set November targets",
            outcome: "Data-driven community strategy with clear growth targets"
        },
        {
            title: "Blog Publication QA (LoRA post)",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Technical Writer, SEO Specialist",
            objectives: "Final proof; schedule publish for Thu",
            outcome: "Technical content quality-assured and scheduled for publication"
        }
    ],
    "2025-11-04": [
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Product updates and developer feedback integration",
            outcome: "Developer needs reflected in product roadmap"
        },
        {
            title: "Technical Content Review",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Tech Writers, Engineering SMEs",
            objectives: "Review technical content quality and accuracy",
            outcome: "High-quality technical content ready for publication"
        }
    ],
    "2025-11-14": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-11-21": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-11-28": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-11-05": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "Marketing campaign coordination and content alignment",
            outcome: "Unified messaging across marketing and developer channels"
        },
        {
            title: "DevRel AMA Live Session",
            type: "external",
            duration: "1.0h",
            participants: "DevRel panel, Engineering leads, Community",
            objectives: "Real-time Q&A; collect FAQs for docs update",
            outcome: "Community engagement increased and documentation gaps identified"
        }
    ],
    "2025-11-06": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Team coordination and weekly progress review",
            outcome: "Team alignment and effective collaboration"
        },
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic review and obstacle removal",
            outcome: "Clear direction and support for upcoming initiatives"
        }
    ],
    "2025-11-07": [
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "Weekly strategic alignment and progress review",
            outcome: "Team alignment and clear priorities for next week"
        }
    ],
    "2025-10-05": [
        {
            title: "TAU Career-Services Intro",
            type: "university",
            duration: "0.75h",
            participants: "DevRel, TAU Career Services",
            objectives: "Secure Oct-Nov on-campus 'AI-video workshop' slot",
            outcome: "University partnership established for campus events"
        },
        {
            title: "Content Editorial Stand-up",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel, Content Manager",
            objectives: "Weekly kick-off: confirm weekly blog/video pipeline & social posts",
            outcome: "Clear content priorities and deliverables for the week"
        },
        {
            title: "Podcast Landscape Mapping",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing, Content Strategy",
            objectives: "Finalise long-list of 15 gen-AI podcasts; rank by reach & relevance",
            outcome: "Strategic podcast outreach roadmap with prioritized targets"
        },
        {
            title: "Lightning-Talk Rehearsal",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, volunteer engineers",
            objectives: "1st-Sunday monthly: dry-run 5-min talks for upcoming meetups",
            outcome: "Polished presentations ready for community events"
        },
        {
            title: "Meetup Venue Shortlist Review",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Event Coordinator, Finance",
            objectives: "Decide top 3 Tel-Aviv venues (budget, A/V) for Nov meetup",
            outcome: "Venue options validated with cost and technical requirements"
        },
        {
            title: "Fine-Tuning Blog Graphics Brief",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Graphic Designer, Technical Writer",
            objectives: "Designer gets refs for diagrams + hero image",
            outcome: "Visual content strategy aligned with technical blog requirements"
        },
        {
            title: "LoRA Fine-tuning Blog Review",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, AI Research Lead, Technical Writer",
            objectives: "Review LoRA fine-tune blog draft and validate technical accuracy",
            outcome: "Technical blog post ready for publication with accurate research insights"
        }
    ],
    "2025-10-06": [
        {
            title: "Bi-Weekly CTO Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "CTO, DevRel",
            objectives: "Strategic alignment and progress review",
            outcome: "CTO updated on community growth and strategic initiatives"
        },
        {
            title: "Podcast Host Outreach Sprint #1",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Content Team, Community Manager",
            objectives: "Send intro mails to top 5 podcast hosts; assign follow-up owners",
            outcome: "Initial podcast outreach campaign launched with clear ownership"
        },
        {
            title: "Developer Onboarding Analysis",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Data Analyst, UX Designer",
            objectives: "Review new developer signup flow and identify friction points",
            outcome: "Optimized onboarding experience with reduced drop-off"
        },
        {
            title: "Hackathon Sponsorship Brainstorm",
            type: "strategic",
            duration: "1.0h",
            participants: "DevRel, Marketing, Business Development",
            objectives: "Identify 5 potential prize sponsors (GPU, cloud credits)",
            outcome: "Sponsor prospect list with contact strategy and value propositions"
        },
        {
            title: "Community Moderator Training I",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Community Moderators, Legal",
            objectives: "Walk through Discord mod dashboard; escalation rules",
            outcome: "Community moderators trained on tools and escalation procedures"
        }
    ],
    "2025-10-07": [
        {
            title: "LinkedIn Creator Collaboration Planning",
            type: "influencer",
            duration: "0.75h",
            participants: "DevRel, Social Media Manager, Content Creator",
            objectives: "Scope 3-reel micro-series about LTX Studio for LinkedIn engagement",
            outcome: "Creator collaboration framework and content calendar established for Month 3-4 engagement focus"
        },
        {
            title: "Weekly Product Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Product Managers, DevRel",
            objectives: "Coordinate on product updates affecting developers",
            outcome: "Aligned messaging and documentation needs"
        },
        {
            title: "Internal Podcast Prep – Facetune Eng",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, Facetune Engineer, Audio Producer",
            objectives: "Brief engineer on talking points & recording tech check",
            outcome: "Engineer prepared for podcast recording with clear messaging"
        },
        {
            title: "Community Moderation Review",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Community Moderators, Legal",
            objectives: "Review community guidelines effectiveness and edge cases",
            outcome: "Updated moderation policies and escalation procedures"
        },
        {
            title: "Meetup Speaker Outreach – Academia",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Academic Relations, Event Coordinator",
            objectives: "Email TAU & Technion labs re: flash talks at Nov meetup",
            outcome: "Academic speakers confirmed for technical presentation slots"
        },
        {
            title: "Content Kanban Grooming",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Content Team, Project Manager",
            objectives: "Move Oct blog/video cards to 'in-progress', assign reviewers",
            outcome: "Content pipeline optimized with clear ownership and timelines"
        }
    ],
    "2025-10-08": [
        {
            title: "Weekly Marketing/Content Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "Marketing, Content Team, DevRel",
            objectives: "Align on content calendar and campaign messaging",
            outcome: "Coordinated content strategy and promotional activities"
        },
        {
            title: "World Summit AI Breakfast Brief",
            type: "external",
            duration: "0.5h",
            participants: "DevRel, Marketing, Social Media Manager",
            objectives: "Sync conference live-tweet plan before heading to venue",
            outcome: "Conference social media strategy finalized and coordinated"
        },
        {
            title: "World Summit AI 2025 Prep",
            type: "external",
            duration: "1.5h",
            participants: "DevRel, Marketing, Travel Coordinator",
            objectives: "Final preparations for Amsterdam conference attendance",
            outcome: "Conference logistics confirmed and networking strategy set"
        },
        {
            title: "Partner Demo Walk-through (at WSAI booth)",
            type: "external",
            duration: "0.5h",
            participants: "DevRel, BD Team, Product Demo Specialist",
            objectives: "Rehearse on-booth LTX video demo with BD team",
            outcome: "Booth demo polished and BD team aligned on key messages"
        },
        {
            title: "Podcast Intro Call – 'Practical AI' host",
            type: "external",
            duration: "0.5h",
            participants: "DevRel, Practical AI Host",
            objectives: "Pitch November episode; lock tentative recording slot",
            outcome: "Podcast recording scheduled with clear episode scope"
        }
    ],
    "2025-10-09": [
        {
            title: "DevRel Team Sync",
            type: "recurring",
            duration: "0.5h",
            participants: "DevRel team",
            objectives: "Weekly team alignment and progress updates",
            outcome: "Team coordination and issue resolution"
        },
        {
            title: "Techstars Creative TLV Scoping Call",
            type: "startup",
            duration: "0.75h",
            participants: "DevRel, Techstars Program Manager",
            objectives: "Explore slot in Jan 26 cohort + sponsor perks",
            outcome: "Startup accelerator partnership framework established"
        },
        {
            title: "Post-Conference Leads Triage",
            type: "tactical",
            duration: "1.0h",
            participants: "DevRel, Sales, Marketing Operations",
            objectives: "Tag hot leads, create follow-up tasks in CRM",
            outcome: "Conference leads properly categorized and assigned for follow-up"
        },
        {
            title: "Video Tutorial Script Table-Read",
            type: "creative",
            duration: "1.0h",
            participants: "DevRel, Technical Writer, Video Producer, Engineering SME",
            objectives: "Read-through 'ComfyUI + LTX' tutorial; collect dev feedback",
            outcome: "Tutorial script refined with technical accuracy and clarity"
        },
        {
            title: "Meetup Eventbrite Page Setup",
            type: "tactical",
            duration: "0.5h",
            participants: "DevRel, Event Coordinator, Marketing",
            objectives: "Draft event description, ticket tiers; assign promo deadlines",
            outcome: "Meetup event page live with registration and promotional timeline"
        },
        {
            title: "Weekly Checkpoint",
            type: "strategic",
            duration: "0.5h",
            participants: "All stakeholders",
            objectives: "End-of-week review: progress, blockers, next week priorities",
            outcome: "Clear priorities and any strategic adjustments for next week"
        }
    ]
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rawMeetingsData };
} else if (typeof window !== 'undefined') {
    window.rawMeetingsData = rawMeetingsData;
} 