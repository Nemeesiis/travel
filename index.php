<?php
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
ini_set('display_errors', 1);
error_reporting(E_ALL);

require_once 'config/db.php';

if ($page < 1) $page = 1;


$limit = 4;
$offset = ($page - 1) * $limit;


$total = $pdo->query("SELECT COUNT(*) FROM posts")->fetchColumn();
$totalPages = ceil($total / $limit);


$stmt = $pdo->prepare("
    SELECT posts.*, users.username 
    FROM posts 
    JOIN users ON posts.user_id = users.id 
    ORDER BY posts.created_at DESC 
    LIMIT :limit OFFSET :offset
");
$stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
$stmt->bindParam(':offset', $offset, PDO::PARAM_INT);
$stmt->execute();
$posts = $stmt->fetchAll();

include 'includes/header.php';
?>

<?php if (empty($posts)): ?>
    <p style="text-align: center; color: #2c3e50;">Пока нет постов.</p>
<?php else: ?>
    <div class="posts-flex">
        <?php foreach ($posts as $post): ?>
            <article class="post-card">
                <?php if (!empty($post['image'])): ?>
                    <img src="<?= htmlspecialchars($post['image']) ?>" alt="<?= htmlspecialchars($post['title']) ?>" class="post-thumbnail">
                <?php endif; ?>
                <div class="content">
                    <h2 class="title">
                        <a href="post.php?id=<?= $post['id'] ?>"><?= htmlspecialchars($post['title']) ?></a>
                    </h2>
                    <div class="meta">
                        <span>Автор: <?= htmlspecialchars($post['username']) ?></span>
                        <span>Дата: <?= date('d.m.Y H:i', strtotime($post['created_at'])) ?></span>
                    </div>
                    <div class="excerpt">
                        <?= nl2br(htmlspecialchars(mb_substr(strip_tags($post['content']), 0, 200))) ?>...
                    </div>
                    <a href="post.php?id=<?= $post['id'] ?>" class="btn-read">Читать далее</a>
                </div>
            </article>
        <?php endforeach; ?>
    </div>

    <?php if ($totalPages > 1): ?>
        <div class="pagination">
            <?php if ($page > 1): ?>
                <a href="?page=<?= $page-1 ?>">« Предыдущая</a>
            <?php endif; ?>
            <?php for ($i = 1; $i <= $totalPages; $i++): ?>
                <?php if ($i == $page): ?>
                    <span class="active"><?= $i ?></span>
                <?php else: ?>
                    <a href="?page=<?= $i ?>"><?= $i ?></a>
                <?php endif; ?>
            <?php endfor; ?>
            <?php if ($page < $totalPages): ?>
                <a href="?page=<?= $page+1 ?>">Следующая »</a>
            <?php endif; ?>
        </div>
    <?php endif; ?>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>