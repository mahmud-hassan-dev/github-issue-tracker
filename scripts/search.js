
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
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
