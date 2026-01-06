/**
 * Google Drive File Picker UI
 * Provides a modal interface for browsing and selecting video files from Google Drive
 */

let selectedFile = null;
let allFiles = [];

/**
 * Initialize Drive Picker
 */
function initDrivePicker() {
    const modal = document.getElementById('drivePickerModal');
    if (!modal) {
        console.error('Drive picker modal not found');
        return;
    }

    // Setup event listeners
    setupPickerEventListeners();
}

/**
 * Setup event listeners for the picker
 */
function setupPickerEventListeners() {
    // Close button
    const closeBtn = document.getElementById('drivePickerClose');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeDrivePicker);
    }

    // Overlay click
    const overlay = document.getElementById('drivePickerOverlay');
    if (overlay) {
        overlay.addEventListener('click', closeDrivePicker);
    }

    // Connect Drive button
    const connectBtn = document.getElementById('connectDriveBtn');
    if (connectBtn) {
        connectBtn.addEventListener('click', handleConnectDrive);
    }

    // Select button
    const selectBtn = document.getElementById('selectDriveFileBtn');
    if (selectBtn) {
        selectBtn.addEventListener('click', handleSelectFile);
    }

    // Cancel button
    const cancelBtn = document.getElementById('cancelDrivePickerBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeDrivePicker);
    }

    // Search input
    const searchInput = document.getElementById('driveSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

/**
 * Open Drive Picker Modal
 */
async function openDrivePicker(onFileSelected) {
    const modal = document.getElementById('drivePickerModal');
    if (!modal) return;

    modal.classList.add('active');

    // Store callback
    window._drivePickerCallback = onFileSelected;

    // Check if already authenticated
    if (window.GoogleDrive && window.GoogleDrive.isAuthenticated()) {
        await loadDriveFiles();
    } else {
        showAuthSection();
    }
}

/**
 * Close Drive Picker Modal
 */
function closeDrivePicker() {
    const modal = document.getElementById('drivePickerModal');
    if (modal) {
        modal.classList.remove('active');
    }
    selectedFile = null;
    updateSelectedInfo();
}

/**
 * Show authentication section
 */
function showAuthSection() {
    const authSection = document.getElementById('driveAuthSection');
    const filesSection = document.getElementById('driveFilesSection');
    const toolbar = document.getElementById('drivePickerToolbar');

    if (authSection) authSection.style.display = 'flex';
    if (filesSection) filesSection.style.display = 'none';
    if (toolbar) toolbar.style.display = 'none';
}

/**
 * Show files section
 */
function showFilesSection() {
    const authSection = document.getElementById('driveAuthSection');
    const filesSection = document.getElementById('driveFilesSection');
    const toolbar = document.getElementById('drivePickerToolbar');

    if (authSection) authSection.style.display = 'none';
    if (filesSection) filesSection.style.display = 'block';
    if (toolbar) toolbar.style.display = 'flex';
}

/**
 * Handle Connect Drive button click
 */
async function handleConnectDrive() {
    const connectBtn = document.getElementById('connectDriveBtn');
    if (connectBtn) {
        connectBtn.disabled = true;
        connectBtn.textContent = 'Connecting...';
    }

    try {
        await window.GoogleDrive.authenticate();
        await loadDriveFiles();
    } catch (error) {
        console.error('Authentication failed:', error);
        alert('Failed to connect to Google Drive. Please try again.');

        if (connectBtn) {
            connectBtn.disabled = false;
            connectBtn.textContent = 'Connect Google Drive';
        }
    }
}

/**
 * Load files from Google Drive
 */
async function loadDriveFiles() {
    showFilesSection();
    showLoading();

    try {
        const files = await window.GoogleDrive.listVideoFiles();
        allFiles = files;
        renderFiles(files);
    } catch (error) {
        console.error('Error loading files:', error);
        showError('Failed to load files from Google Drive');
    }
}

/**
 * Show loading state
 */
function showLoading() {
    const content = document.getElementById('driveFilesContent');
    if (!content) return;

    content.innerHTML = `
        <div class="drive-loading">
            <div class="drive-spinner"></div>
            <p>Loading your videos...</p>
        </div>
    `;
}

/**
 * Show error message
 */
function showError(message) {
    const content = document.getElementById('driveFilesContent');
    if (!content) return;

    content.innerHTML = `
        <div class="drive-empty-state">
            <svg width="64" height="64" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="32" cy="32" r="28"/>
                <line x1="32" y1="20" x2="32" y2="32"/>
                <line x1="32" y1="40" x2="32" y2="44"/>
            </svg>
            <p>${message}</p>
            <button class="btn btn-primary" onclick="loadDriveFiles()">Try Again</button>
        </div>
    `;
}

/**
 * Render files in grid
 */
function renderFiles(files) {
    const content = document.getElementById('driveFilesContent');
    if (!content) return;

    if (files.length === 0) {
        content.innerHTML = `
            <div class="drive-empty-state">
                <svg width="64" height="64" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="8" y="8" width="48" height="48" rx="4"/>
                    <path d="M20 32h24M32 20v24"/>
                </svg>
                <p>No video files found in your Google Drive</p>
                <p style="font-size: var(--font-size-xs); margin-top: var(--space-sm);">Upload some videos to get started</p>
            </div>
        `;
        return;
    }

    content.innerHTML = `
        <div class="drive-files-grid">
            ${files.map(file => `
                <div class="drive-file-card" data-file-id="${file.id}" onclick="selectDriveFile('${file.id}')">
                    <div class="drive-file-thumbnail">
                        ${file.thumbnailLink
                            ? `<img src="${file.thumbnailLink}" alt="${file.name}">`
                            : `<svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="8" y="6" width="32" height="36" rx="2"/>
                                <path d="M18 18l12 9-12 9V18z"/>
                               </svg>`
                        }
                    </div>
                    <div class="drive-file-info">
                        <div class="drive-file-name" title="${file.name}">${file.name}</div>
                        <div class="drive-file-meta">
                            <span>${window.GoogleDrive.formatFileSize(file.size)}</span>
                            <span>${window.GoogleDrive.formatRelativeDate(file.modifiedTime)}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

/**
 * Select a file
 */
function selectDriveFile(fileId) {
    // Remove previous selection
    document.querySelectorAll('.drive-file-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked card
    const card = document.querySelector(`[data-file-id="${fileId}"]`);
    if (card) {
        card.classList.add('selected');
    }

    // Store selected file
    selectedFile = allFiles.find(f => f.id === fileId);
    updateSelectedInfo();
}

/**
 * Update selected file info in footer
 */
function updateSelectedInfo() {
    const info = document.getElementById('driveSelectedInfo');
    const selectBtn = document.getElementById('selectDriveFileBtn');

    if (!info || !selectBtn) return;

    if (selectedFile) {
        info.textContent = `Selected: ${selectedFile.name}`;
        selectBtn.disabled = false;
    } else {
        info.textContent = 'No file selected';
        selectBtn.disabled = true;
    }
}

/**
 * Handle file selection confirmation
 */
function handleSelectFile() {
    if (!selectedFile) return;

    // Call the callback with selected file
    if (window._drivePickerCallback) {
        window._drivePickerCallback(selectedFile);
    }

    closeDrivePicker();
}

/**
 * Handle search input
 */
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();

    if (!query) {
        renderFiles(allFiles);
        return;
    }

    const filtered = allFiles.filter(file =>
        file.name.toLowerCase().includes(query)
    );

    renderFiles(filtered);
}

// Make functions globally available
window.openDrivePicker = openDrivePicker;
window.closeDrivePicker = closeDrivePicker;
window.selectDriveFile = selectDriveFile;
window.loadDriveFiles = loadDriveFiles;
window.initDrivePicker = initDrivePicker;
