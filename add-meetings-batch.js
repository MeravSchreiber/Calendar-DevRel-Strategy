// Temporary script to add remaining meetings in batches
// This will be used to generate the meeting data and then removed

const additionalMeetings = {
    // October 2025 - Continue Week 1
    "2025-10-09": [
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
        }
    ],
    
    // October 2025 - Week 2
    "2025-10-12": [
        // Keep existing Creator→Coder Challenge meeting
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
            title: "Internal Guest Brief – Mobile AI Lead",
            type: "creative",
            duration: "0.5h",
            participants: "DevRel, Dana (Mobile Lead), Content Producer",
            objectives: "Prep Dana for podcast segment on Photoleap",
            outcome: "Mobile lead prepared for podcast appearance with clear messaging"
        }
    ],

    // November 2025 additions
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
            title: "Podcast Editing Review (Rough Cut)",
            type: "creative",
            duration: "0.75h",
            participants: "DevRel, Audio Editor, Content Quality Manager",
            objectives: "Mark edits / sound fixes before final mix",
            outcome: "Podcast quality assured and ready for final production"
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

    // December 2025 additions
    "2025-12-07": [
        {
            title: "TAU Hack-Day Logistics",
            type: "university",
            duration: "0.75h",
            participants: "DevRel, TAU Event Coordinator, Facilities",
            objectives: "Book venue & catering for 22 Dec mini-hack",
            outcome: "University hackathon event logistics finalized"
        },
        {
            title: "Live-Stream Tech Rehearsal (Hackathon)",
            type: "tactical",
            duration: "0.75h",
            participants: "DevRel, Streaming Engineer, Community Manager",
            objectives: "Test OBS + Discord stage for kick-off",
            outcome: "Livestream infrastructure tested and optimized"
        },
        {
            title: "Podcast Recording – 'Latent Space'",
            type: "external",
            duration: "0.75h",
            participants: "DevRel, Latent Space Host, Technical SME",
            objectives: "Record 45-min episode on kernel optimisation",
            outcome: "Advanced technical content created for developer audience"
        },
        {
            title: "Hackathon FAQ Final Review",
            type: "tactical",
            duration: "0.5h",
            participants: "DevRel, Community Team, Legal",
            objectives: "Publish FAQ to Devpost + Discord pins",
            outcome: "Comprehensive FAQ published for participant clarity"
        }
    ],

    // January 2026 additions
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
            title: "TikTok Reel Storyboard Review – Collab #2",
            type: "influencer",
            duration: "0.75h",
            participants: "DevRel, Creative Director, TikTok Creator",
            objectives: "Approve script for 'Facetune AI secrets' reel",
            outcome: "Second influencer collaboration content approved for production"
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
    ]
};

console.log("Additional meetings structure prepared for calendar integration.");
console.log("Total new meeting sessions:", Object.values(additionalMeetings).flat().length); 