
const API_BASE_URL = 'https://phi-lab-server.vercel.app/api/v1/lab';

async function fetchAllIssues() {
    try {
        const response = await fetch(`${API_BASE_URL}/issues`);
        if (!response.ok) {
            throw new Error('Failed to fetch issues');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching issues:', error);
        return null;
    }
}

async function fetchIssueById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/issue/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch issue');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching issue:', error);
        return null;
    }
}

async function searchIssues(query) {
    try {
        const response = await fetch(`${API_BASE_URL}/issues/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error('Failed to search issues');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error searching issues:', error);
        return null;
    }
}
