<?php
/**
 * Tự động gửi Webhook đến GitHub Actions khi đăng/sửa/xóa bài viết, sản phẩm hoặc danh mục
 * Bạn có thể dán đoạn code này vào file functions.php của giao diện (Theme) 
 * hoặc dùng plugin WPCode (Snippets).
 */

// ĐIỀN THÔNG TIN CỦA BẠN VÀO ĐÂY:
define('GITHUB_REPO_OWNER', 'teekayyj-dotcom'); // Tên tài khoản GitHub của bạn
define('GITHUB_REPO_NAME', 'Barishidi-website'); // Tên Repository GitHub
define('GITHUB_PERSONAL_ACCESS_TOKEN', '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'); // Tạo ở GitHub -> Settings -> Developer settings -> Personal access tokens (Fine-grained)

function trigger_github_actions_webhook()
{
    // CƠ CHẾ CHỐNG QUÁ TẢI (DEBOUNCE):
    // Giới hạn chỉ gửi 1 lệnh Webhook trong vòng 30 giây để tránh bị GitHub Actions tạo nhiều Workflow thừa 
    // (vì WordPress thường lưu ngầm rất nhiều lần khi ấn Cập nhật)
    if (get_transient('github_webhook_triggered')) {
        return;
    }
    set_transient('github_webhook_triggered', true, 30);

    $url = 'https://api.github.com/repos/' . GITHUB_REPO_OWNER . '/' . GITHUB_REPO_NAME . '/dispatches';

    $body = json_encode(array(
        'event_type' => 'update_website', // Phải khớp với 'types' trong file deploy-hostinger.yml
        'client_payload' => array(
            'message' => 'Cập nhật từ WordPress Hostinger'
        )
    ));

    $args = array(
        'body' => $body,
        'headers' => array(
            'Accept' => 'application/vnd.github.v3+json',
            'Authorization' => 'token ' . GITHUB_PERSONAL_ACCESS_TOKEN,
            'Content-Type' => 'application/json',
            'User-Agent' => 'WordPress-Webhook'
        ),
        'timeout' => 15,
        'blocking' => false, // Đặt false để WordPress không bị chậm (chờ GitHub) khi bấm nút Lưu
    );

    $response = wp_remote_post($url, $args);

    if (is_wp_error($response)) {
        error_log('Lỗi gửi GitHub Webhook: ' . $response->get_error_message());
    }
}

// 1. Hàm bọc cho Bài viết/Sản phẩm (Posts)
function trigger_webhook_for_posts($post_id)
{
    if (wp_is_post_autosave($post_id) || wp_is_post_revision($post_id)) {
        return;
    }
    $allowed_post_types = array('post', 'page', 'product', 'lookbook', 'showroom');
    $post_type = get_post_type($post_id);

    if (in_array($post_type, $allowed_post_types)) {
        trigger_github_actions_webhook();
    }
}

// 2. Hàm bọc cho Danh mục (Terms/Categories/Tags)
function trigger_webhook_for_terms($term_id, $tt_id, $taxonomy)
{
    $allowed_taxonomies = array('category', 'product_cat', 'product_tag');
    if (in_array($taxonomy, $allowed_taxonomies)) {
        trigger_github_actions_webhook();
    }
}

// Bắt sự kiện Bài viết / Sản phẩm
add_action('save_post', 'trigger_webhook_for_posts');
add_action('deleted_post', 'trigger_webhook_for_posts');

// Bắt sự kiện Danh mục (Thêm/Sửa/Xóa ảnh hoặc tên danh mục)
add_action('create_term', 'trigger_webhook_for_terms', 10, 3);
add_action('edit_term', 'trigger_webhook_for_terms', 10, 3);
add_action('delete_term', 'trigger_webhook_for_terms', 10, 3);
