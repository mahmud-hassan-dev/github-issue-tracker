
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch();
        }, 500);
    });
});

async function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        await loadIssues();
        return;
    }
    
    showLoading();
    
    const data = await searchIssues(query);
    
    if (data && data.data) {
        allIssues = data.data;
        displayIssues(allIssues);
        updateCounts(allIssues);
    } else {
        showNoResults();
        updateCounts([]);
    }
    
    hideLoading();
}
