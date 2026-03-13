document.addEventListener('DOMContentLoaded', function() {
    const likeBtn = document.getElementById('likeBtn');
    if (likeBtn) {
        likeBtn.addEventListener('click', async function(e) {
            e.preventDefault();

            const postId = this.dataset.postId;
            const countSpan = document.getElementById('likesCount');
            this.disabled = true;

            try {
                const formData = new FormData();
                formData.append('post_id', postId);

                const response = await fetch('like.php', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();

                if (data.success) {
                    countSpan.textContent = data.new_count;
                    if (data.action === 'liked') {
                        likeBtn.classList.add('liked');
                    } else {
                        likeBtn.classList.remove('liked');
                    }
                } else {
                    if (data.error === 'not_authorized') {
                        alert('Чтобы ставить лайки, войдите на сайт');
                        window.location.href = 'login.php';
                    } else {
                        alert('Ошибка: ' + data.error);
                    }
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Произошла ошибка соединения');
            } finally {
                this.disabled = false;
            }
        });
    }

    function initCommentLikes() {
        const commentLikeBtns = document.querySelectorAll('.comment-like-btn');
        console.log('initCommentLikes: найдено кнопок', commentLikeBtns.length); 
        commentLikeBtns.forEach(btn => {
            btn.addEventListener('click', async function(e) {
                e.preventDefault();

                const commentId = this.dataset.commentId;
                const countSpan = this.querySelector('.comment-likes-count');
                console.log('Лайк комментария, id:', commentId);

                this.disabled = true;

                try {
                    const formData = new FormData();
                    formData.append('comment_id', commentId);

                    const response = await fetch('comment_like.php', {
                        method: 'POST',
                        body: formData
                    });
                    const data = await response.json();
                    console.log('Ответ сервера:', data); 

                    if (data.success) {
                        countSpan.textContent = data.new_count;
                        if (data.action === 'liked') {
                            this.classList.add('liked');
                        } else {
                            this.classList.remove('liked');
                        }
                    } else {
                        if (data.error === 'not_authorized') {
                            alert('Чтобы ставить лайки, войдите на сайт');
                            window.location.href = 'login.php';
                        } else {
                            alert('Ошибка: ' + data.error);
                        }
                    }
                } catch (error) {
                    console.error('Error:', error);
                    alert('Произошла ошибка соединения');
                } finally {
                    this.disabled = false;
                }
            });
        });
    }

  
    const commentForm = document.getElementById('comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const errorDiv = document.getElementById('comment-error');
            errorDiv.style.display = 'none';

            const formData = new FormData(commentForm);
            const commentText = formData.get('comment').trim();
            if (!commentText) {
                showError('Комментарий не может быть пустым');
                return;
            }

            const submitBtn = commentForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';

            try {
                const response = await fetch('add_comment.php', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();

                if (data.success) {
                    addCommentToDOM(data.comment);
                    commentForm.querySelector('textarea').value = '';
                    const countSpan = document.getElementById('comment-count');
                    let currentCount = parseInt(countSpan.textContent) || 0;
                    countSpan.textContent = currentCount + 1;
                } else {
                    let errorMsg = 'Ошибка при отправке';
                    if (data.error === 'not_authorized') errorMsg = 'Необходимо авторизоваться';
                    else if (data.error === 'empty_comment') errorMsg = 'Комментарий не может быть пустым';
                    else if (data.error === 'post_not_found') errorMsg = 'Пост не найден';
                    showError(errorMsg);
                }
            } catch (error) {
                showError('Ошибка соединения');
                console.error(error);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    function addCommentToDOM(comment) {
        const commentsList = document.getElementById('comments-list');
        const newCommentHtml = `
            <div class="comment" id="comment-${comment.id}">
                <div class="comment-header">
                    <span class="comment-author">${comment.username}</span>
                    <span class="comment-date">${comment.created_at}</span>
                </div>
                <div class="comment-text">${comment.comment}</div>
                <div class="comment-likes">
                    <button class="comment-like-btn" data-comment-id="${comment.id}">
                        <span class="like-icon">❤️</span>
                        <span class="comment-likes-count">0</span>
                    </button>
                </div>
            </div>
        `;
        commentsList.insertAdjacentHTML('afterbegin', newCommentHtml);


        const newBtn = document.getElementById(`comment-${comment.id}`).querySelector('.comment-like-btn');
        newBtn.addEventListener('click', async function(e) {
            e.preventDefault();

            const commentId = this.dataset.commentId;
            const countSpan = this.querySelector('.comment-likes-count');
            console.log('Лайк нового комментария, id:', commentId); 
            this.disabled = true;

            try {
                const formData = new FormData();
                formData.append('comment_id', commentId);

                const response = await fetch('comment_like.php', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                console.log('Ответ сервера (новый):', data); 

                if (data.success) {
                    countSpan.textContent = data.new_count;
                    if (data.action === 'liked') {
                        this.classList.add('liked');
                    } else {
                        this.classList.remove('liked');
                    }
                } else {
                    if (data.error === 'not_authorized') {
                        alert('Чтобы ставить лайки, войдите на сайт');
                        window.location.href = 'login.php';
                    } else {
                        alert('Ошибка: ' + data.error);
                    }
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Произошла ошибка соединения');
            } finally {
                this.disabled = false;
            }
        });
    }

    function showError(msg) {
        const errorDiv = document.getElementById('comment-error');
        errorDiv.textContent = msg;
        errorDiv.style.display = 'block';
    }

    initCommentLikes();
});