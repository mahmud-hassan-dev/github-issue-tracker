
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
    
    const statusBadge = document.getElementById('modalStatusBadge');
    if (issue.status === 'open') {
        statusBadge.textContent = 'OPENED';
        statusBadge.className = 'badge bg-green-500 text-white px-4 py-3 font-semibold uppercase';
    } else {
        statusBadge.textContent = 'CLOSED';
        statusBadge.className = 'badge bg-purple-500 text-white px-4 py-3 font-semibold uppercase';
    }
    
    document.getElementById('modalCreatedBy').textContent = issue.author;
    const date = new Date(issue.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' });
    document.getElementById('modalCreatedAt').textContent = formattedDate;
    
    const labelsContainer = document.getElementById('modalLabels');
    labelsContainer.innerHTML = issue.labels.map(label => getLabelBadge(label)).join('');
    
    document.getElementById('modalDescription').textContent = issue.description;
    
    document.getElementById('modalAuthor').textContent = issue.author;
    
    const priorityClass = getModalPriorityBadgeClass(issue.priority);
    document.getElementById('modalPriority').innerHTML = `
        <span class="badge ${priorityClass} text-white px-4 py-3 text-sm font-bold uppercase">${issue.priority}</span>
    `;
}

function getModalPriorityBadgeClass(priority) {
    switch(priority.toLowerCase()) {
        case 'high':
            return 'bg-red-500 border-none';
        case 'medium':
            return 'bg-yellow-500 border-none';
        case 'low':
            return 'bg-gray-400 border-none';
        default:
            return 'badge-ghost';
    }
}

