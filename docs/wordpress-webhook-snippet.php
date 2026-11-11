<?php
/**
 * Tự động gửi Webhook đến GitHub Actions khi đăng/sửa/xóa bài viết, sản phẩm hoặc danh mục
 * Bạn có thể dán đoạn code này vào file functions.php của giao diện (Theme) 
 * hoặc dùng plugin WPCode (Snippets).
 * 
 * HƯỚNG DẪN BẢO MẬT:
 * Tuyệt đối không lưu trực tiếp Token vào file công khai. 
 * Hãy khai báo các hằng số này trong file wp-config.php của WordPress trên Hosting:
 * 
 * define('GITHUB_REPO_OWNER', 'TÊN_GITHUB_OWNER');
 * define('GITHUB_REPO_NAME', 'TÊN_REPOSITORY');
 * define('GITHUB_PERSONAL_ACCESS_TOKEN', 'MÃ_PERSONAL_ACCESS_TOKEN_CỦA_BẠN');
 */

// Lấy thông tin từ wp-config.php hoặc biến môi trường server:
if (!defined('GITHUB_REPO_OWNER')) {
    define('GITHUB_REPO_OWNER', getenv('GITHUB_REPO_OWNER') ?: 'YOUR_GITHUB_OWNER');
}
if (!defined('GITHUB_REPO_NAME')) {
    define('GITHUB_REPO_NAME', getenv('GITHUB_REPO_NAME') ?: 'YOUR_REPO_NAME');
}
if (!defined('GITHUB_PERSONAL_ACCESS_TOKEN')) {
    define('GITHUB_PERSONAL_ACCESS_TOKEN', getenv('GITHUB_PERSONAL_ACCESS_TOKEN') ?: 'YOUR_GITHUB_PERSONAL_ACCESS_TOKEN');
}

function trigger_github_actions_webhook()
{
    // Kiểm tra cấu hình token trước khi gọi
    if (GITHUB_PERSONAL_ACCESS_TOKEN === 'YOUR_GITHUB_PERSONAL_ACCESS_TOKEN' || empty(GITHUB_PERSONAL_ACCESS_TOKEN)) {
        return;
    }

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

// Bắt sự kiện Trình đơn / Menu (Khi Admin lưu hoặc cập nhật Menu chính / Header Menu)
add_action('wp_update_nav_menu', 'trigger_github_actions_webhook');
