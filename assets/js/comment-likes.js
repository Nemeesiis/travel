async function toggleCommentLike(btn) {
    const commentId = btn.dataset.commentId;
    const countSpan = btn.querySelector('.comment-likes-count');
    btn.disabled = true;
    try {
        const formData = new FormData();
        formData.append('comment_id', commentId);
        const response = await fetch('comment_like.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.success) {
            countSpan.textContent = data.new_count;
            if (data.action === 'liked') {
                btn.classList.add('liked');
            } else {
                btn.classList.remove('liked');
            }
        } else {
            alert('Ошибка: ' + data.error);
        }
    } catch (error) {
        console.error(error);
        alert('Ошибка соединения');
    } finally {
        btn.disabled = false;
    }
}