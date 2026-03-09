
let allIssues = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', async () => {
    await loadIssues();
});

async function loadIssues() {
    showLoading();
    const data = await fetchAllIssues();
    
    if (data && data.data) {
        allIssues = data.data;
        displayIssues(allIssues);
        updateCounts(allIssues);
    } else {
        showNoResults();
    }
    hideLoading();
}

function displayIssues(issues) {
    const grid = document.getElementById('issuesGrid');
    const noResults = document.getElementById('noResults');
    
    if (!issues || issues.length === 0) {
        grid.classList.add('hidden');
        noResults.classList.remove('hidden');
        return;
    }
    
    grid.classList.remove('hidden');
    noResults.classList.add('hidden');
    
    grid.innerHTML = issues.map(issue => createIssueCard(issue)).join('');
    
    document.querySelectorAll('.issue-card').forEach(card => {
        card.addEventListener('click', () => {
            const issueId = card.dataset.issueId;
            openIssueModal(issueId);
        });
    });
}

function createIssueCard(issue) {
    const borderClass = issue.status === 'open' ? 'border-t-4 border-green-500' : 'border-t-4 border-purple-500';
    const statusBadgeClass = issue.status === 'open' ? 'badge-success' : 'badge-secondary';
    const priorityClass = getPriorityBadgeClass(issue.priority);
    
    const date = new Date(issue.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    const description = issue.description.length > 100 
        ? issue.description.substring(0, 100) + '...' 
        : issue.description;
    
    return `
        <div class="card bg-white shadow-md hover:shadow-xl transition-shadow cursor-pointer ${borderClass} issue-card" data-issue-id="${issue.id}">
            <div class="card-body p-4">
                <h3 class="card-title text-lg font-bold text-gray-900 mb-2">${issue.title}</h3>
                <p class="text-sm text-gray-600 mb-4">${description}</p>
                
                <div class="flex flex-wrap gap-2 mb-3">
                    <span class="badge ${statusBadgeClass}">${issue.status}</span>
                    <span class="badge ${priorityClass}">${issue.priority}</span>
                </div>
                
                <div class="flex flex-wrap gap-2 mb-3">
                    ${issue.labels.map(label => `<span class="badge badge-outline text-xs">${label}</span>`).join('')}
                </div>
                
                <div class="text-xs text-gray-500 mt-2">
                    <p>By ${issue.author}</p>
                    <p>${formattedDate}</p>
                </div>
            </div>
        </div>
    `;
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

function filterIssues(filter) {
    currentFilter = filter;
    
    const allTab = document.getElementById('tabAll');
    const openTab = document.getElementById('tabOpen');
    const closedTab = document.getElementById('tabClosed');
    
    [allTab, openTab, closedTab].forEach(tab => {
        tab.classList.remove('bg-indigo-500', 'text-white', 'hover:bg-indigo-600');
        tab.classList.add('hover:bg-gray-100');
    });
    
    const activeTab = document.getElementById(`tab${filter.charAt(0).toUpperCase() + filter.slice(1)}`);
    activeTab.classList.remove('hover:bg-gray-100');
    activeTab.classList.add('bg-indigo-500', 'text-white', 'hover:bg-indigo-600');
    
    let filtered = allIssues;
    if (filter !== 'all') {
        filtered = allIssues.filter(issue => issue.status === filter);
    }
    
    displayIssues(filtered);
    
    updateCountsWithFilter(filtered.length);
}

function updateCounts(issues) {
    const totalCount = issues.length;
    const openCount = issues.filter(issue => issue.status === 'open').length;
    const closedCount = issues.filter(issue => issue.status === 'closed').length;
    
    document.getElementById('issueCount').textContent = totalCount;
    document.getElementById('openCount').textContent = openCount;
    document.getElementById('closedCount').textContent = closedCount;
}

function updateCountsWithFilter(filteredCount) {
    const openCount = allIssues.filter(issue => issue.status === 'open').length;
    const closedCount = allIssues.filter(issue => issue.status === 'closed').length;
    
    document.getElementById('issueCount').textContent = filteredCount;
    document.getElementById('openCount').textContent = openCount;
    document.getElementById('closedCount').textContent = closedCount;
}

function showLoading() {
    document.getElementById('loadingSpinner').classList.remove('hidden');
    document.getElementById('issuesGrid').classList.add('hidden');
    document.getElementById('noResults').classList.add('hidden');
}

function hideLoading() {
    document.getElementById('loadingSpinner').classList.add('hidden');
}

function showNoResults() {
    document.getElementById('noResults').classList.remove('hidden');
    document.getElementById('issuesGrid').classList.add('hidden');
}
