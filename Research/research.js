// Filter functionality
function filterPosts(category) {
  const posts = document.querySelectorAll('.blog-post');
  const buttons = document.querySelectorAll('.filter-btn');
  
  // Update active button
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  // Filter posts
  posts.forEach(post => {
    if (category === 'all' || post.getAttribute('data-category') === category) {
      post.style.display = 'block';
      setTimeout(() => post.style.opacity = '1', 0);
    } else {
      post.style.display = 'none';
      post.style.opacity = '0';
    }
  });
}

// Search functionality
function searchPosts() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const posts = document.querySelectorAll('.blog-post');

  if (searchTerm === '') {
    posts.forEach(post => post.style.display = 'block');
    return;
  }

  posts.forEach(post => {
    const title = post.querySelector('h2').textContent.toLowerCase();
    const excerpt = post.querySelector('.blog-excerpt').textContent.toLowerCase();
    
    if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
      post.style.display = 'block';
    } else {
      post.style.display = 'none';
    }
  });
}

// Allow Enter key in search
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') searchPosts();
    });
  }
});
