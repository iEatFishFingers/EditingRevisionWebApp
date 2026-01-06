/**
 * Google Drive API Integration
 * Handles authentication and file operations with Google Drive
 */

// Google Cloud OAuth Client ID
const GOOGLE_CLIENT_ID = '420283103298-thlqhujubj1o2pfc9r5u0mad9qgadv73.apps.googleusercontent.com';

// Google API Key
const GOOGLE_API_KEY = 'AIzaSyCKRUexVzWLFGOShwOyLRo-2bjNVD2A4t8';

// Google API configuration
const SCOPES = 'https://www.googleapis.com/auth/drive.readonly';
const DISCOVERY_DOCS = ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'];

// State management
let gapiInited = false;
let gisInited = false;
let tokenClient;
let accessToken = null;

/**
 * Initialize Google API and Google Identity Services
 */
function initGoogleDrive() {
    return new Promise((resolve, reject) => {
        // Load the Google API client library
        gapi.load('client', async () => {
            try {
                await gapi.client.init({
                    apiKey: GOOGLE_API_KEY,
                    discoveryDocs: DISCOVERY_DOCS,
                });
                gapiInited = true;
                console.log('✅ Google API initialized');
                maybeEnableDriveButton();
                resolve();
            } catch (error) {
                console.error('Error initializing Google API:', error);
                reject(error);
            }
        });

        // Initialize Google Identity Services
        tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: SCOPES,
            callback: '', // defined later
        });
        gisInited = true;
        console.log('✅ Google Identity Services initialized');
        maybeEnableDriveButton();
    });
}

/**
 * Enable Drive button when both libraries are loaded
 */
function maybeEnableDriveButton() {
    if (gapiInited && gisInited) {
        const connectBtn = document.getElementById('connectDriveBtn');
        if (connectBtn) {
            connectBtn.disabled = false;
            connectBtn.textContent = 'Connect Google Drive';
        }
    }
}

/**
 * Handle authentication and get access token
 */
function authenticateGoogleDrive() {
    return new Promise((resolve, reject) => {
        tokenClient.callback = async (resp) => {
            if (resp.error !== undefined) {
                reject(resp);
                return;
            }

            accessToken = gapi.client.getToken().access_token;
            console.log('✅ Authenticated with Google Drive');

            // Save token to localStorage (with expiration)
            const tokenData = {
                token: accessToken,
                timestamp: Date.now(),
                expiresIn: 3600000 // 1 hour in milliseconds
            };
            localStorage.setItem('googleDriveToken', JSON.stringify(tokenData));

            resolve(accessToken);
        };

        // Check if we have a valid token in localStorage
        const savedToken = getStoredToken();
        if (savedToken) {
            gapi.client.setToken({ access_token: savedToken });
            accessToken = savedToken;
            resolve(savedToken);
            return;
        }

        // Request new token
        if (gapi.client.getToken() === null) {
            tokenClient.requestAccessToken({ prompt: 'consent' });
        } else {
            tokenClient.requestAccessToken({ prompt: '' });
        }
    });
}

/**
 * Get stored token if still valid
 */
function getStoredToken() {
    try {
        const tokenData = localStorage.getItem('googleDriveToken');
        if (!tokenData) return null;

        const parsed = JSON.parse(tokenData);
        const now = Date.now();

        // Check if token is still valid (within expiration time)
        if (now - parsed.timestamp < parsed.expiresIn) {
            return parsed.token;
        } else {
            // Token expired, remove it
            localStorage.removeItem('googleDriveToken');
            return null;
        }
    } catch (e) {
        console.error('Error reading stored token:', e);
        return null;
    }
}

/**
 * Sign out from Google Drive
 */
function signOutGoogleDrive() {
    const token = gapi.client.getToken();
    if (token !== null) {
        google.accounts.oauth2.revoke(token.access_token);
        gapi.client.setToken('');
        accessToken = null;
        localStorage.removeItem('googleDriveToken');
        console.log('✅ Signed out from Google Drive');
    }
}

/**
 * List video files from Google Drive
 * @param {number} maxResults - Maximum number of results to return
 * @returns {Promise<Array>} Array of video files
 */
async function listVideoFiles(maxResults = 50) {
    try {
        const response = await gapi.client.drive.files.list({
            pageSize: maxResults,
            fields: 'files(id, name, mimeType, size, modifiedTime, thumbnailLink, webContentLink, iconLink)',
            q: "mimeType contains 'video/' and trashed=false",
            orderBy: 'modifiedTime desc'
        });

        const files = response.result.files;

        if (!files || files.length === 0) {
            console.log('No video files found in Google Drive');
            return [];
        }

        console.log(`✅ Found ${files.length} video files`);
        return files;
    } catch (error) {
        console.error('Error listing files:', error);
        throw error;
    }
}

/**
 * Get direct streaming URL for a video file
 * @param {string} fileId - Google Drive file ID
 * @returns {string} Streaming URL
 */
function getVideoStreamUrl(fileId) {
    if (!accessToken) {
        throw new Error('Not authenticated with Google Drive');
    }

    // Use the Drive API v3 endpoint for streaming
    return `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&access_token=${accessToken}`;
}

/**
 * Get file metadata
 * @param {string} fileId - Google Drive file ID
 * @returns {Promise<Object>} File metadata
 */
async function getFileMetadata(fileId) {
    try {
        const response = await gapi.client.drive.files.get({
            fileId: fileId,
            fields: 'id, name, mimeType, size, modifiedTime, thumbnailLink, webContentLink'
        });
        return response.result;
    } catch (error) {
        console.error('Error getting file metadata:', error);
        throw error;
    }
}

/**
 * Check if user is authenticated
 * @returns {boolean} True if authenticated
 */
function isAuthenticated() {
    return accessToken !== null || getStoredToken() !== null;
}

/**
 * Format file size to human readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
function formatFileSize(bytes) {
    if (!bytes) return 'Unknown size';

    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format date to relative time
 * @param {string} dateString - ISO date string
 * @returns {string} Relative time
 */
function formatRelativeDate(dateString) {
    const now = new Date();
    const past = new Date(dateString);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return past.toLocaleDateString();
}

// Export functions
window.GoogleDrive = {
    init: initGoogleDrive,
    authenticate: authenticateGoogleDrive,
    signOut: signOutGoogleDrive,
    listVideoFiles: listVideoFiles,
    getVideoStreamUrl: getVideoStreamUrl,
    getFileMetadata: getFileMetadata,
    isAuthenticated: isAuthenticated,
    formatFileSize: formatFileSize,
    formatRelativeDate: formatRelativeDate
};
