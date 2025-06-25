# DevRel Manager Onboarding Calendar

An interactive calendar application for the Lightricks DevRel Manager's two-month onboarding schedule (August-September 2025).

## Overview

This calendar displays a comprehensive onboarding schedule for a new Developer Relations Manager at Lightricks, featuring:

- **Color-coded meetings** by type (Strategic, Tactical, Creative, External, Recurring)
- **Interactive calendar view** with detailed meeting information
- **Statistics dashboard** showing total meetings, hours, and event breakdowns
- **Responsive design** that works on desktop and mobile devices

## Features

### 🎨 Color-Coded Meeting Types
- **🔵 Strategic** (Blue): High-level planning, vision alignment, and strategic discussions
- **🟢 Tactical** (Green): Implementation planning, technical deep-dives, and operational tasks
- **🟠 Creative** (Orange): Content creation, brainstorming sessions, and creative collaboration
- **🟣 External** (Purple): External events, conferences, and community engagement
- **🔴 Recurring** (Red): Weekly syncs and ongoing meetings

### 📅 Interactive Calendar
- Navigate between months using arrow buttons
- Click on any day with meetings to view details
- Click on individual meeting blocks to see full meeting information
- Modal popup with comprehensive meeting details including:
  - Meeting objectives
  - Expected outcomes
  - Participants
  - Duration
  - Meeting type

### 📊 Statistics Dashboard
- Total number of meetings across the two-month period
- Total hours scheduled
- Number of external events
- Number of recurring meetings

## Meeting Schedule Highlights

### Week 1 (Aug 4-8): Orientation and Team Alignment
- HR onboarding and office setup
- CTO vision sync and strategic alignment
- Engineering and product team introductions
- Marketing, brand, and legal briefings
- AI model deep-dive session

### Week 2 (Aug 11-15): Planning Foundations
- Start of weekly recurring syncs
- Community platforms planning
- Developer documentation planning
- Moderation policy workshop
- SDK onboarding session

### Week 3 (Aug 18-22): Dev Tooling & Content
- GitHub and Hugging Face strategy
- Content brainstorming with engineers
- API design review
- Documentation and content follow-up

### Week 4 (Aug 25-29): Community Strategy
- Discord and forum setup
- Community launch strategy review
- External champions identification
- First developer blog review

### Week 5 (Sep 1-5): Pre-Launch Execution
- Community support planning
- Documentation finalization
- Tutorial video planning
- External champions onboarding
- Launch readiness review

### Week 6 (Sep 8-12): Industry Engagement
- Journey 2025 Conference (Tel Aviv)
- Post-conference debrief
- Community platform final QA
- Launch rehearsal

### Week 7 (Sep 15-19): Soft Launch & Monitoring
- Early access soft-launch
- NVIDIA GTC 2025 Keynote (Virtual)
- Community monitoring and feedback

### Week 8 (Sep 22-26): 🎉 Launch Week
- Developer community launch day
- Community feedback sync
- AMA planning
- Community health check

### Week 9 (Sep 29-30): Transition to Ongoing Rhythm
- Metrics review and OKR planning
- Product integration sync
- Post-launch retrospective
- Celebratory team outing

## Key External Events

- **Journey 2025 Conference** (Sep 9, Tel Aviv): Premier Israel high-tech conference
- **NVIDIA GTC 2025 Keynote** (Sep 17, Virtual): AI hardware/software announcements
- **Open Source Summit Europe** (Aug 25-27, Virtual): Community building and GenAI topics
- **Tel Aviv AI Developers Meetup** (Aug 22): Local AI/ML community networking

## How to Use

1. **Open the application**: Simply open `index.html` in any modern web browser
2. **Navigate the calendar**: Use the arrow buttons to move between August and September 2025
3. **View meeting details**: Click on any day with colored meeting blocks to see details
4. **Explore statistics**: View the summary statistics at the bottom of the page
5. **Close modals**: Click the X button or click outside the modal to close meeting details

## Technical Details

- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks required)
- **Design**: Modern, responsive design with glassmorphism effects
- **Data**: All meeting data is stored in the JavaScript file for easy modification
- **Compatibility**: Works on all modern browsers (Chrome, Firefox, Safari, Edge)

## Customization

To modify the calendar:

1. **Add new meetings**: Edit the `meetingsData` object in `script.js`
2. **Change colors**: Modify the CSS variables in `styles.css`
3. **Update styling**: Customize the design by editing `styles.css`
4. **Add features**: Extend the `DevRelCalendar` class in `script.js`

## Meeting Data Structure

Each meeting follows this structure:
```javascript
{
    title: "Meeting Title",
    type: "strategic|tactical|creative|external|recurring",
    duration: "1.0h",
    participants: "List of participants",
    objectives: "Meeting objectives and goals",
    outcome: "Expected outcomes and deliverables"
}
```

## Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for demonstration purposes. Feel free to use and modify as needed.

---

**Created for Lightricks DevRel Manager Onboarding Schedule**  
*August-September 2025* 