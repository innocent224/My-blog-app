// Initialize posts
let posts = [
    {
        id: 1,
        title: 'Welcome to My Blog',
        content: 'This is your first blog post. Click edit to modify it or create new posts!',
        date: new Date().toLocaleDateString(),
        author: 'Admin'
    }
];
let editingPostId = null;

// DOM Elements
const createBtn = document.getElementById('createBtn');
const postForm = document.getElementById('postForm');
const formTitle = document.getElementById('formTitle');
const titleInput = document.getElementById('titleInput');
const authorInput = document.getElementById('authorInput');
const contentInput = document.getElementById('contentInput');
const saveBtn = document.getElementById('saveBtn');
const saveBtnText = document.getElementById('saveBtnText');
const cancelBtn = document.getElementById('cancelBtn');
const postsContainer = document.getElementById('postsContainer');
const emptyState = document.getElementById('emptyState');

// Load posts on page load
document.addEventListener('DOMContentLoaded', renderPosts);

// Event Listeners
createBtn.addEventListener('click', showCreateForm);
cancelBtn.addEventListener('click', hideForm);
saveBtn.addEventListener('click', savePost);

function showCreateForm() {
    editingPostId = null;
    formTitle.textContent = 'Create New Post';
    saveBtnText.textContent = 'Publish';
    titleInput.value = '';
    authorInput.value = '';
    contentInput.value = '';
    postForm.classList.remove('hidden');
    createBtn.classList.add('hidden');
}

function hideForm() {
    postForm.classList.add('hidden');
    createBtn.classList.remove('hidden');
    editingPostId = null;
}

function renderPosts() {
    if (posts.length === 0) {
        postsContainer.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    postsContainer.classList.remove('hidden');
    emptyState.classList.add('hidden');
    postsContainer.innerHTML = '';
    
    posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <div class="post-header">
                <div class="post-info">
                    <h2>${post.title}</h2>
                    <div class="post-meta">
                        <span>By ${post.author}</span>
                        <span>•</span>
                        <span>${post.date}</span>
                    </div>
                </div>
                <div class="post-actions">
                    <button class="action-btn edit-btn" onclick="editPost(${post.id})">✏️</button>
                    <button class="action-btn delete-btn" onclick="deletePost(${post.id})">🗑️</button>
                </div>
            </div>
            <p class="post-content">${post.content}</p>
        `;
        postsContainer.appendChild(postCard);
    });
}

function savePost() {
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const content = contentInput.value.trim();
    
    if (!title || !author || !content) {
        alert('Please fill in all fields');
        return;
    }
    
    if (editingPostId) {
        const postIndex = posts.findIndex(p => p.id === editingPostId);
        if (postIndex !== -1) {
            posts[postIndex] = {
                ...posts[postIndex],
                title,
                author,
                content
            };
        }
    } else {
        const newPost = {
            id: Date.now(),
            title,
            author,
            content,
            date: new Date().toLocaleDateString()
        };
        posts.unshift(newPost);
    }
    
    hideForm();
    renderPosts();
}

function editPost(postId) {
    const post = posts.find(p => p.id === postId);
    
    if (post) {
        editingPostId = postId;
        formTitle.textContent = 'Edit Post';
        saveBtnText.textContent = 'Update';
        titleInput.value = post.title;
        authorInput.value = post.author;
        contentInput.value = post.content;
        postForm.classList.remove('hidden');
        createBtn.classList.add('hidden');
    }
}

function deletePost(postId) {
    if (!confirm('Are you sure you want to delete this post?')) {
        return;
    }
    
    posts = posts.filter(p => p.id !== postId);
    renderPosts();
}