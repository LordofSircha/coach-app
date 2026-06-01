// Initialize or load data
let sessions = JSON.parse(localStorage.getItem('coachSessions')) || [];

// Set current date in header
document.getElementById('current-date').innerText = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
});

// Switch between Dashboard and Manage tabs
function switchTab(tabId) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active-view'));
    document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active-view');
    document.getElementById('nav-' + tabId).classList.add('active');
    
    if(tabId === 'dashboard') renderDashboard();
}

// Render the dashboard
function renderDashboard() {
    const list = document.getElementById('session-list');
    list.innerHTML = '';
    
    const today = new Date().toISOString().split('T')[0];
    
    // Filter for today's sessions and sort by time
    const todaysSessions = sessions
        .filter(s => s.date === today)
        .sort((a, b) => a.time.localeCompare(b.time));

    if (todaysSessions.length === 0) {
        list.innerHTML = '<p>No sessions scheduled for today. Enjoy the rest!</p>';
        return;
    }

    todaysSessions.forEach((session, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <h3>${session.time} - ${session.type}</h3>
                <button class="btn-toggle" onclick="toggleDetails(${index})">Details</button>
            </div>
            <div class="details" id="details-${index}">
                <p><strong>Plan:</strong><br>${session.plan.replace(/\n/g, '<br>')}</p>
                <button class="btn-toggle" style="background:#d32f2f; margin-top:10px;" onclick="deleteSession('${session.id}')">Delete</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function toggleDetails(index) {
    const details = document.getElementById(`details-${index}`);
    details.style.display = details.style.display === 'block' ? 'none' : 'block';
}

// Handle Form Submission
document.getElementById('add-session-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newSession = {
        id: Date.now().toString(),
        date: document.getElementById('session-date').value,
        time: document.getElementById('session-time').value,
        type: document.getElementById('session-type').value,
        plan: document.getElementById('session-plan').value
    };

    sessions.push(newSession);
    localStorage.setItem('coachSessions', JSON.stringify(sessions));
    
    this.reset();
    alert('Session Saved!');
    switchTab('dashboard'); // Jump back to see it
});

function deleteSession(id) {
    if(confirm('Delete this session?')) {
        sessions = sessions.filter(s => s.id !== id);
        localStorage.setItem('coachSessions', JSON.stringify(sessions));
        renderDashboard();
    }
}

// Initial render
renderDashboard();