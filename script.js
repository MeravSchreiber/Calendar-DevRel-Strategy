// Meetings data will be loaded from meetings-data.js

// --- STRATEGY-DRIVEN MEETING ENHANCEMENTS ---
function enhanceMeetingsData(meetingsData) {
    // First, add date fields to all existing meetings
    Object.keys(meetingsData).forEach(dateStr => {
        if (meetingsData[dateStr]) {
            meetingsData[dateStr] = meetingsData[dateStr].map(meeting => ({
                ...meeting,
                date: dateStr // Add date field to each meeting
            }));
        }
    });

    const addMeeting = (date, meeting) => {
        if (!meetingsData[date]) meetingsData[date] = [];
        meetingsData[date].push({
            ...meeting,
            date: date // Ensure new meetings also have date field
        });
    };
    
    // Helper to get all Sundays in a month (changed from Mondays since we shifted to Israeli work week)
    function getSundays(year, month) {
        const sundays = [];
        const d = new Date(year, month, 1);
        while (d.getMonth() === month) {
            if (d.getDay() === 0) sundays.push(new Date(d)); // 0 = Sunday
            d.setDate(d.getDate() + 1);
        }
        return sundays;
    }
    
    // Helper to get all Tuesdays in a month (changed from Wednesdays since we shifted)
    function getTuesdays(year, month) {
        const tuesdays = [];
        const d = new Date(year, month, 1);
        while (d.getMonth() === month) {
            if (d.getDay() === 2) tuesdays.push(new Date(d)); // 2 = Tuesday
            d.setDate(d.getDate() + 1);
        }
        return tuesdays;
    }
    
    // --- 1. Make CTO sync ACTUALLY bi-weekly (keep only first and third Sunday of each month) ---
    const ctoSyncTitle = "Bi-Weekly CTO Sync";
    const allSundays = [
        ...getSundays(2025, 7), // August
        ...getSundays(2025, 8), // September
        ...getSundays(2025, 9), // October
        ...getSundays(2025, 10), // November
        ...getSundays(2025, 11), // December
        ...getSundays(2026, 0)  // January 2026
    ];
    
    console.log("DEBUG: All Sundays found:", allSundays.map(m => m.toISOString().split('T')[0]));
    
    // Remove CTO syncs on 2nd and 4th Sunday of each month
    allSundays.forEach((sunday, index) => {
        const year = sunday.getFullYear();
        const month = String(sunday.getMonth() + 1).padStart(2, '0');
        const day = String(sunday.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;
        
        const monthIndex = Math.floor(index / 4); // Which month we're in
        const weekOfMonth = index % 4; // Which week of the month (0-3)
        
        console.log(`DEBUG: Checking ${dateStr} - month ${monthIndex}, week ${weekOfMonth}`);
        
        // Keep only 1st and 3rd Sunday (indices 0 and 2)
        if (weekOfMonth === 1 || weekOfMonth === 3) {
            if (meetingsData[dateStr]) {
                const beforeCount = meetingsData[dateStr].length;
                meetingsData[dateStr] = meetingsData[dateStr].filter(m => m.title !== ctoSyncTitle);
                const afterCount = meetingsData[dateStr].length;
                console.log(`Removed CTO sync from ${dateStr} (${weekOfMonth + 1}${weekOfMonth === 0 ? 'st' : weekOfMonth === 1 ? 'nd' : weekOfMonth === 2 ? 'rd' : 'th'} Sunday) - ${beforeCount} -> ${afterCount} meetings`);
                
                // Remove the date entirely if no meetings left
                if (meetingsData[dateStr].length === 0) {
                    delete meetingsData[dateStr];
                    console.log(`Deleted empty date ${dateStr}`);
                }
            }
        }
    });
    
    // --- 2. Remove all DevRel weekly sync meetings ---
    const devRelSyncTitle = "Weekly DevRel Team Sync";
    Object.keys(meetingsData).forEach(dateStr => {
        if (meetingsData[dateStr]) {
            const originalLength = meetingsData[dateStr].length;
            meetingsData[dateStr] = meetingsData[dateStr].filter(m => 
                m.title !== devRelSyncTitle && m.title !== "DevRel Team Sync"
            );
            if (meetingsData[dateStr].length < originalLength) {
                console.log(`Removed DevRel sync from ${dateStr} - ${originalLength} -> ${meetingsData[dateStr].length} meetings`);
                
                // Remove the date entirely if no meetings left
                if (meetingsData[dateStr].length === 0) {
                    delete meetingsData[dateStr];
                    console.log(`Deleted empty date ${dateStr}`);
                }
            }
        }
    });
    
    // --- 3. Add bi-weekly HR and Branding sync (Tuesdays) ---
    const hrBrandingSync = {
        title: "HR & Branding Bi-Weekly Sync",
        type: "recurring",
        duration: "0.5h",
        participants: "HR, Brand Manager, DevRel",
        objectives: "Bi-weekly check-in on HR and branding topics, onboarding, and employer brand initiatives.",
        outcome: "Alignment on HR/branding and DevRel support."
    };
    const tuesdays = [
        ...getTuesdays(2025, 7), // August
        ...getTuesdays(2025, 8), // September
        ...getTuesdays(2025, 9), // October
        ...getTuesdays(2025, 10), // November
        ...getTuesdays(2025, 11), // December
        ...getTuesdays(2026, 0)  // January 2026
    ];
    tuesdays.forEach((date, i) => {
        if (i % 2 === 0) {
            addMeeting(date.toISOString().split('T')[0], { ...hrBrandingSync });
        }
    });
    
    // --- 4. In first month, add meeting with dev team leaders ---
    addMeeting("2025-08-11", { // Updated date: was "2025-08-12", now shifted back by 1 day
        title: "Dev Team Leaders: Product/Tech Overview",
        type: "strategic",
        duration: "1.5h",
        participants: "All Dev Team Leaders, DevRel",
        objectives: "Understand what each team is working on, key challenges, and AI innovation focus.",
        outcome: "Map of team projects and contacts for deeper 1:1s."
    });
    
    // --- 5. Add 1:1 meetings with developers (spread over first month) ---
    const devs = [
        "Facetune Dev 1", "Videoleap Dev 1", "Photoleap Dev 1", "LTX Studio Dev 1",
        "Facetune Dev 2", "Videoleap Dev 2", "Photoleap Dev 2", "LTX Studio Dev 2"
    ];
    devs.forEach((dev, i) => {
        const week = Math.floor(i / 4);
        const day = 17 + (i % 4); // Aug 17-20, Aug 24-27 (shifted back by 1 day)
        addMeeting(`2025-08-${day < 10 ? '0' + day : day}`, {
            title: `1:1: Developer Interest in Content (${dev})`,
            type: "creative",
            duration: "0.5h",
            participants: `${dev}, DevRel`,
            objectives: "Discuss interest in writing blogs/tutorials, AI, and public speaking.",
            outcome: "Identify internal champions and content ideas."
        });
    });
    
    // --- 6. Add meetings to revamp blog content ---
    addMeeting("2025-08-19", { // Updated date: was "2025-08-20", now shifted back by 1 day
        title: "Blog Editorial Planning: Lightricks AI Tech Blog",
        type: "creative",
        duration: "1.0h",
        participants: "DevRel, Content Editor, Eng Leads",
        objectives: "Plan blog revamp, editorial calendar, and content themes.",
        outcome: "Clear content pipeline and editorial process."
    });
    addMeeting("2025-08-26", { // Updated date: was "2025-08-27", now shifted back by 1 day
        title: "Content Brainstorm: AI/ML Tutorials & Deep Dives",
        type: "creative",
        duration: "1.0h",
        participants: "DevRel, Engineers, Content Team",
        objectives: "Brainstorm technical blog/tutorial topics (LTX Video, Photoleap, etc.)",
        outcome: "List of prioritized blog/tutorial topics."
    });
    addMeeting("2025-09-02", { // Updated date: was "2025-09-03", now shifted back by 1 day
        title: "Editorial Review: Blog Drafts & Social Campaigns",
        type: "creative",
        duration: "1.0h",
        participants: "DevRel, Content Editor, Social Media Manager",
        objectives: "Review blog drafts, plan social media tie-ins, and finalize content for launch.",
        outcome: "Ready-to-publish content and social posts."
    });
    
    // --- 7. Add meetings to find/discuss relevant conferences in Israel ---
    addMeeting("2025-08-12", { // Updated date: was "2025-08-13", now shifted back by 1 day
        title: "Conference Scouting: Israel AI/ML Events",
        type: "external",
        duration: "1.0h",
        participants: "DevRel, Marketing, Eng Lead",
        objectives: "Research and shortlist relevant AI/ML conferences and meetups in Israel.",
        outcome: "List of target events and plan for attendance/networking."
    });
    addMeeting("2025-09-09", { // Updated date: was "2025-09-10", now shifted back by 1 day
        title: "Conference Planning: Speaker/Networking Prep",
        type: "external",
        duration: "1.0h",
        participants: "DevRel, Eng Champions, Marketing",
        objectives: "Prepare for upcoming conferences, identify potential speakers, and plan networking strategy.",
        outcome: "Internal experts ready for future speaking/networking."
    });
    return meetingsData;
}

// Process meetings data: enhance only (no need to move Friday/Saturday since we already shifted everything)
const meetingsData = enhanceMeetingsData(rawMeetingsData);

console.log("=== FINAL MEETINGS DATA DEBUG ===");
Object.keys(meetingsData).sort().forEach(date => {
    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dateObj.getDay()];
    console.log(`${date} (${dayName}): ${meetingsData[date].length} meetings`);
    meetingsData[date].forEach(meeting => {
        console.log(`  - ${meeting.title} (date field: ${meeting.date})`);
    });
});

// Check for weekend meetings (Friday/Saturday)
const weekendMeetings = Object.keys(meetingsData).filter(date => {
    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    const dayOfWeek = dateObj.getDay();
    return dayOfWeek === 5 || dayOfWeek === 6; // Friday or Saturday
});

if (weekendMeetings.length > 0) {
    console.log("❌ PROBLEM: Still have weekend meetings:", weekendMeetings);
} else {
    console.log("✅ SUCCESS: No weekend meetings found");
}

// Calendar functionality
class DevRelCalendar {
    constructor() {
        this.currentDate = new Date(2025, 7, 1); // August 2025
        this.today = new Date();
        this.init();
    }

    init() {
        this.renderCalendar();
        this.setupEventListeners();
        this.updateStats();
    }

    setupEventListeners() {
        // Top navigation
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        });

        // Bottom pagination
        document.getElementById('prevMonthBottom').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
            this.scrollToTop();
        });

        document.getElementById('nextMonthBottom').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
            this.scrollToTop();
        });

        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });
    }

    renderCalendar() {
        const calendar = document.getElementById('calendar');
        const currentMonthDisplay = document.getElementById('currentMonth');
        const currentMonthBottom = document.getElementById('currentMonthBottom');
        
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        const monthYearText = `${this.getMonthName(month)} ${year}`;
        currentMonthDisplay.textContent = monthYearText;
        currentMonthBottom.textContent = monthYearText;
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        let calendarHTML = '';
        // Helper to escape quotes for HTML attributes
        const escapeQuotes = str => str.replace(/'/g, "&#39;").replace(/"/g, '&quot;');
        
        for (let i = 0; i < 42; i++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i);
            
            const isCurrentMonth = currentDate.getMonth() === month;
            const isToday = this.isToday(currentDate);
            const dateString = this.formatDate(currentDate);
            const meetings = meetingsData[dateString] || [];
            
            const dayClass = `calendar-day${!isCurrentMonth ? ' other-month' : ''}${isToday ? ' today' : ''}`;
            
            // Debug log for calendar rendering
            if (meetings.length > 0) {
                console.log(`Rendering ${dateString}: ${meetings.length} meetings on ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][currentDate.getDay()]}`);
            }
            
            calendarHTML += `
                <div class="${dayClass}" data-date="${dateString}">
                    <div class="day-number">${currentDate.getDate()}</div>
                    <div class="meetings">
                        ${meetings.map(meeting => `
                            <div class="meeting ${meeting.type}" onclick="calendar.showMeetingDetails('${dateString}', '${escapeQuotes(meeting.title)}')">
                                ${meeting.title}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        calendar.innerHTML = calendarHTML;
        
        // Add click listeners to calendar days
        calendar.addEventListener('click', (e) => {
            if (e.target.classList.contains('calendar-day')) {
                const dateString = e.target.dataset.date;
                const meetings = meetingsData[dateString] || [];
                if (meetings.length > 0) {
                    this.showDayMeetings(dateString, meetings);
                }
            }
        });
    }

    showMeetingDetails(dateString, meetingTitle) {
        const meetings = meetingsData[dateString] || [];
        const meeting = meetings.find(m => m.title === meetingTitle);
        
        if (meeting) {
            document.getElementById('modalTitle').textContent = meeting.title;
            // Use the meeting's actual date field (which gets updated when moved from Friday/Saturday to Sunday)
            const displayDate = meeting.date || dateString;
            document.getElementById('modalDate').textContent = this.formatDateForDisplay(displayDate);
            document.getElementById('modalType').textContent = meeting.type.charAt(0).toUpperCase() + meeting.type.slice(1);
            document.getElementById('modalDuration').textContent = meeting.duration;
            document.getElementById('modalParticipants').textContent = meeting.participants;
            document.getElementById('modalObjectives').textContent = meeting.objectives;
            document.getElementById('modalOutcome').textContent = meeting.outcome;
            
            const modal = document.getElementById('meetingModal');
            modal.classList.add('show');
        }
    }

    showDayMeetings(dateString, meetings) {
        if (meetings.length === 1) {
            this.showMeetingDetails(dateString, meetings[0].title);
        } else {
            // Show first meeting by default, but could be enhanced to show a list
            this.showMeetingDetails(dateString, meetings[0].title);
        }
    }

    closeModal() {
        const modal = document.getElementById('meetingModal');
        modal.classList.remove('show');
    }

    updateStats() {
        let totalMeetings = 0;
        let totalHours = 0;
        let externalEvents = 0;
        let recurringMeetings = 0;

        Object.values(meetingsData).forEach(dayMeetings => {
            dayMeetings.forEach(meeting => {
                totalMeetings++;
                const hours = parseFloat(meeting.duration.replace('h', ''));
                totalHours += hours;
                
                if (meeting.type === 'external') {
                    externalEvents++;
                }
                if (meeting.type === 'recurring') {
                    recurringMeetings++;
                }
            });
        });

        document.getElementById('totalMeetings').textContent = totalMeetings;
        document.getElementById('totalHours').textContent = totalHours.toFixed(1);
        document.getElementById('externalEvents').textContent = externalEvents;
        document.getElementById('recurringMeetings').textContent = recurringMeetings;
    }

    getMonthName(month) {
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return months[month];
    }

    formatDate(date) {
        // Ensure we format dates consistently in local timezone
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatDateForDisplay(dateString) {
        // Fix timezone issue by parsing date as local date
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day); // month is 0-indexed
        return date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    isToday(date) {
        return date.toDateString() === this.today.toDateString();
    }

    scrollToTop() {
        // Scroll to the top of the calendar smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Initialize the calendar when the page loads
let calendar;
document.addEventListener('DOMContentLoaded', () => {
    calendar = new DevRelCalendar();
}); 