/**
 * Video Review Page - Frame.io Clone MVP
 * Core functionality: Video playback with timestamp comments
 */

// State management
let comments = [];
let currentUser = {
    id: 1,
    name: 'John Doe',
    initials: 'JD'
};

// DOM Elements
let videoPlayer, commentsList, newCommentForm, videoPlaceholder;
let addCommentBtn, submitCommentBtn, cancelCommentBtn, closeCommentFormBtn;
let commentText, currentTimestampEl, videoDurationEl, commentCountEl;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    setupEventListeners();
    loadMockComments();

    console.log('%c🎬 Video Review Page Loaded', 'color: #ef4444; font-size: 14px; font-weight: bold;');
});

/**
 * Initialize DOM elements
 */
function initializeElements() {
    videoPlayer = document.getElementById('videoPlayer');
    commentsList = document.getElementById('commentsList');
    newCommentForm = document.getElementById('newCommentForm');
    videoPlaceholder = document.getElementById('videoPlaceholder');

    addCommentBtn = document.getElementById('addCommentBtn');
    submitCommentBtn = document.getElementById('submitComment');
    cancelCommentBtn = document.getElementById('cancelComment');
    closeCommentFormBtn = document.getElementById('closeCommentForm');

    commentText = document.getElementById('commentText');
    currentTimestampEl = document.getElementById('currentTimestamp');
    videoDurationEl = document.getElementById('videoDuration');
    commentCountEl = document.getElementById('commentCount');
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Load demo video button
    const loadDemoBtn = document.getElementById('loadDemoVideo');
    if (loadDemoBtn) {
        loadDemoBtn.addEventListener('click', loadDemoVideo);
    }

    // Video player events
    videoPlayer.addEventListener('loadedmetadata', handleVideoLoaded);
    videoPlayer.addEventListener('timeupdate', handleTimeUpdate);
    videoPlayer.addEventListener('click', handleVideoClick);

    // Comment form events
    addCommentBtn.addEventListener('click', openCommentForm);
    submitCommentBtn.addEventListener('click', submitComment);
    cancelCommentBtn.addEventListener('click', closeCommentForm);
    closeCommentFormBtn.addEventListener('click', closeCommentForm);

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

/**
 * Load demo video (using a sample video URL)
 */
function loadDemoVideo() {
    // Using a public domain sample video
    const demoVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

    videoPlayer.src = demoVideoUrl;
    videoPlaceholder.style.display = 'none';
    videoPlayer.style.display = 'block';
    videoPlayer.load();

    // Auto-play after loading
    videoPlayer.addEventListener('loadeddata', () => {
        videoPlayer.play().catch(e => {
            console.log('Auto-play prevented:', e);
        });
    }, { once: true });
}

/**
 * Handle video loaded
 */
function handleVideoLoaded() {
    const duration = formatTime(videoPlayer.duration);
    videoDurationEl.textContent = duration;
    renderCommentMarkers();
}

/**
 * Handle video time update
 */
function handleTimeUpdate() {
    if (newCommentForm.style.display !== 'none') {
        currentTimestampEl.textContent = formatTime(videoPlayer.currentTime);
    }
}

/**
 * Handle video click (pause to add comment)
 */
function handleVideoClick(e) {
    // Don't interfere with native controls
    if (e.target.tagName === 'VIDEO') {
        // Optional: pause and open comment form
        // videoPlayer.pause();
        // openCommentForm();
    }
}

/**
 * Open comment form
 */
function openCommentForm() {
    videoPlayer.pause();
    newCommentForm.style.display = 'block';
    currentTimestampEl.textContent = formatTime(videoPlayer.currentTime);
    commentText.focus();
}

/**
 * Close comment form
 */
function closeCommentForm() {
    newCommentForm.style.display = 'none';
    commentText.value = '';
}

/**
 * Submit comment
 */
function submitComment() {
    const text = commentText.value.trim();

    if (!text) {
        alert('Please enter a comment');
        return;
    }

    const comment = {
        id: Date.now(),
        text: text,
        timestamp: videoPlayer.currentTime,
        author: currentUser.name,
        authorInitials: currentUser.initials,
        time: new Date().toISOString(),
        replies: []
    };

    comments.push(comment);
    renderComments();
    renderCommentMarkers();
    closeCommentForm();
    updateCommentCount();

    // Save to localStorage
    saveComments();
}

/**
 * Render comments list
 */
function renderComments() {
    // Sort comments by timestamp
    const sortedComments = [...comments].sort((a, b) => a.timestamp - b.timestamp);

    if (sortedComments.length === 0) {
        commentsList.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3">
                    <path d="M48 32a2 2 0 01-2 2H18l-8 8V18a2 2 0 012-2h34a2 2 0 012 2z"/>
                </svg>
                <p>No comments yet</p>
                <p class="empty-state-hint">Click "Add" to leave feedback</p>
            </div>
        `;
        return;
    }

    commentsList.innerHTML = sortedComments.map(comment => `
        <div class="comment-item" data-comment-id="${comment.id}" data-timestamp="${comment.timestamp}">
            <div class="comment-header">
                <div class="comment-author">
                    <div class="author-avatar">${comment.authorInitials}</div>
                    <div class="author-info">
                        <div class="author-name">${comment.author}</div>
                        <div class="comment-time">${formatRelativeTime(comment.time)}</div>
                    </div>
                </div>
                <div class="comment-timestamp">
                    <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="6" cy="6" r="5"/>
                        <path d="M6 3v3l2 1"/>
                    </svg>
                    ${formatTime(comment.timestamp)}
                </div>
            </div>
            <div class="comment-text">${escapeHtml(comment.text)}</div>
            <div class="comment-actions">
                <button class="comment-action-btn" onclick="seekToComment(${comment.timestamp})">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 3l6 6-6 6V3z"/>
                    </svg>
                    Go to time
                </button>
                <button class="comment-action-btn" onclick="deleteComment(${comment.id})">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h8M5 6V4a1 1 0 011-1h2a1 1 0 011 1v2M10 6v7a1 1 0 01-1 1H5a1 1 0 01-1-1V6"/>
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    `).join('');

    // Add click listeners to seek to timestamp
    document.querySelectorAll('.comment-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.comment-action-btn')) {
                const timestamp = parseFloat(item.dataset.timestamp);
                seekToComment(timestamp);
            }
        });
    });
}

/**
 * Render comment markers on video
 */
function renderCommentMarkers() {
    const markers = document.getElementById('commentMarkers');
    if (!markers || !videoPlayer.duration) return;

    markers.innerHTML = comments.map((comment, index) => {
        const percentage = (comment.timestamp / videoPlayer.duration) * 100;
        return `
            <div class="comment-marker"
                 style="left: ${percentage}%; top: 10%;"
                 data-comment-id="${comment.id}"
                 data-timestamp="${comment.timestamp}"
                 title="${comment.text.substring(0, 50)}...">
                ${index + 1}
            </div>
        `;
    }).join('');

    // Add click listeners to markers
    markers.querySelectorAll('.comment-marker').forEach(marker => {
        marker.addEventListener('click', (e) => {
            e.stopPropagation();
            const timestamp = parseFloat(marker.dataset.timestamp);
            const commentId = parseInt(marker.dataset.commentId);
            seekToComment(timestamp);
            highlightComment(commentId);
        });
    });
}

/**
 * Seek to comment timestamp
 */
function seekToComment(timestamp) {
    videoPlayer.currentTime = timestamp;
    videoPlayer.play().catch(e => console.log('Play prevented:', e));
}

/**
 * Highlight comment in list
 */
function highlightComment(commentId) {
    document.querySelectorAll('.comment-item').forEach(item => {
        item.classList.remove('active');
    });

    const commentItem = document.querySelector(`[data-comment-id="${commentId}"]`);
    if (commentItem) {
        commentItem.classList.add('active');
        commentItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Delete comment
 */
function deleteComment(commentId) {
    if (!confirm('Delete this comment?')) return;

    comments = comments.filter(c => c.id !== commentId);
    renderComments();
    renderCommentMarkers();
    updateCommentCount();
    saveComments();
}

/**
 * Update comment count
 */
function updateCommentCount() {
    const count = comments.length;
    commentCountEl.innerHTML = `
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 10a2 2 0 01-2 2H4l-2 2V4a2 2 0 012-2h8a2 2 0 012 2z"/>
        </svg>
        ${count} comment${count !== 1 ? 's' : ''}
    `;
}

/**
 * Keyboard shortcuts
 */
function handleKeyboard(e) {
    // Space to pause/play (when not in input)
    if (e.code === 'Space' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (videoPlayer.paused) {
            videoPlayer.play();
        } else {
            videoPlayer.pause();
        }
    }

    // C to add comment
    if (e.code === 'KeyC' && !e.ctrlKey && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        openCommentForm();
    }

    // Escape to close comment form
    if (e.code === 'Escape') {
        closeCommentForm();
    }
}

/**
 * Format time (seconds to MM:SS or HH:MM:SS)
 */
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
}

/**
 * Format relative time
 */
function formatRelativeTime(dateString) {
    const now = new Date();
    const past = new Date(dateString);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return past.toLocaleDateString();
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Save comments to localStorage
 */
function saveComments() {
    try {
        localStorage.setItem('videoComments', JSON.stringify(comments));
    } catch (e) {
        console.error('Failed to save comments:', e);
    }
}

/**
 * Load comments from localStorage
 */
function loadComments() {
    try {
        const saved = localStorage.getItem('videoComments');
        if (saved) {
            comments = JSON.parse(saved);
            renderComments();
            updateCommentCount();
        }
    } catch (e) {
        console.error('Failed to load comments:', e);
    }
}

/**
 * Load saved comments
 */
function loadMockComments() {
    // Load any saved comments from localStorage
    loadComments();
    renderComments();
    updateCommentCount();
}

// Make functions globally available
window.seekToComment = seekToComment;
window.deleteComment = deleteComment;
