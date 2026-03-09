
async function openIssueModal(issueId) {
    const modal = document.getElementById('issueModal');
    
    modal.showModal();
    
    const data = await fetchIssueById(issueId);
    
    if (data && data.data) {
        const issue = data.data;
        populateModal(issue);
    }
}

function populateModal(issue) {
    document.getElementById('modalTitle').textContent = issue.title;
    
    const topBadgesContainer = document.getElementById('modalTopBadges');
    const statusBadgeClass = issue.status === 'open' ? 'badge-success' : 'badge-secondary';
    
    let badgesHTML = `<span class="badge ${statusBadgeClass} text-white">${issue.status.toUpperCase()}</span>`;
    
    issue.labels.forEach(label => {
        const labelClass = getLabelBadgeClass(label);
        badgesHTML += `<span class="badge ${labelClass}">${label.toUpperCase()}</span>`;
    });
    
    topBadgesContainer.innerHTML = badgesHTML;
    
    document.getElementById('modalDescription').textContent = issue.description;
    
    document.getElementById('modalAuthor').textContent = issue.author;
    document.getElementById('modalCreatedBy').textContent = issue.author;
    
    const priorityBadgeClass = getPriorityBadgeClass(issue.priority);
    document.getElementById('modalPriority').innerHTML = `
        <span class="badge ${priorityBadgeClass} text-white">${issue.priority.toUpperCase()}</span>
    `;
    
    const date = new Date(issue.createdAt);
    const formattedDate = formatRelativeTime(date);
    document.getElementById('modalCreatedAt').textContent = formattedDate;
}

function getLabelBadgeClass(label) {
    const labelLower = label.toLowerCase();
    if (labelLower.includes('bug')) return 'badge-error';
    if (labelLower.includes('help')) return 'badge-warning';
    if (labelLower.includes('wanted')) return 'badge-warning';
    if (labelLower.includes('feature')) return 'badge-info';
    if (labelLower.includes('enhancement')) return 'badge-info';
    return 'badge-outline';
}

function getPriorityBadgeClass(priority) {
    switch(priority.toLowerCase()) {
        case 'high':
            return 'badge-error';
        case 'medium':
            return 'badge-warning';
        case 'low':
            return 'badge-info';
        default:
            return 'badge-ghost';
    }
}

function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'today';
    } else if (diffDays === 1) {
        return 'yesterday';
    } else if (diffDays < 30) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
}
