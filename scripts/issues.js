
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
    const statusIconBg = issue.status === 'open' ? 'bg-green-50' : 'bg-purple-50';
    const priorityClass = getPriorityBadgeClass(issue.priority);
    
    const date = new Date(issue.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' });
    
    const description = issue.description.length > 100 
        ? issue.description.substring(0, 100) + '...' 
        : issue.description;
    
    // Status icon from assets folder
    const statusIconSrc = issue.status === 'open' 
        ? './assets/Open-Status.png'
        : './assets/Closed- Status .png';
    
    return `
        <div class="card bg-white shadow-md hover:shadow-xl transition-shadow cursor-pointer ${borderClass} issue-card relative" data-issue-id="${issue.id}">
            <div class="card-body p-4">
                <div class="flex items-start justify-between mb-3">
                    <div class="w-10 h-10 rounded-full ${statusIconBg} flex items-center justify-center">
                        <img src="${statusIconSrc}" alt="${issue.status}" class="w-5 h-5" />
                    </div>
                    <span class="badge ${priorityClass} text-xs font-semibold uppercase">${issue.priority}</span>
                </div>
                
                <h3 class="card-title text-lg font-bold text-gray-900 mb-2">${issue.title}</h3>
                <p class="text-sm text-gray-600 mb-4">${description}</p>
                
                <div class="flex flex-wrap gap-2 mb-4">
                    ${issue.labels.map(label => getLabelBadge(label)).join('')}
                </div>
                
                <div class="text-xs text-gray-500">
                    <p>#${issue.id} by ${issue.author}</p>
                    <p>${formattedDate}</p>
                </div>
            </div>
        </div>
    `;
}

function getLabelBadge(label) {
    const labelLower = label.toLowerCase();
    let icon = '';
    let colorClass = 'badge-outline';
    
    if (labelLower.includes('bug')) {
        icon = '<img src="./assets/BugDroid.png" alt="bug" class="w-4 h-4 inline-block mr-1" />';
        colorClass = 'bg-red-50 text-red-600 border-red-200';
    } else if (labelLower.includes('help') || labelLower.includes('wanted')) {
        icon = '<img src="./assets/Lifebuoy.png" alt="help" class="w-4 h-4 inline-block mr-1" />';
        colorClass = 'bg-orange-50 text-orange-600 border-orange-200';
    } else if (labelLower.includes('enhancement') || labelLower.includes('feature')) {
        icon = '✨ ';
        colorClass = 'bg-green-50 text-green-600 border-green-200';
    } else if (labelLower.includes('documentation') || labelLower.includes('docs')) {
        icon = '📝 ';
        colorClass = 'bg-blue-50 text-blue-600 border-blue-200';
    } else if (labelLower.includes('question')) {
        icon = '❓ ';
        colorClass = 'bg-purple-50 text-purple-600 border-purple-200';
    }
    
    return `<span class="badge ${colorClass} text-xs font-medium uppercase flex items-center gap-1">${icon}${label}</span>`;
}

function getPriorityBadgeClass(priority) {
    switch(priority.toLowerCase()) {
        case 'high':
            return 'bg-red-50 text-red-600 border border-red-200';
        case 'medium':
            return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
        case 'low':
            return 'bg-gray-100 text-gray-600 border border-gray-300';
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
