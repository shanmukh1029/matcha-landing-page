<?php
/**
 * MATON Theme — header.php
 *
 * Site header with sticky navigation, mobile menu,
 * and the opening <html>/<body> tags.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="<?php bloginfo('description'); ?>" />
    <meta property="og:title" content="<?php wp_title('—', true, 'right'); ?> <?php bloginfo('name'); ?>" />
    <meta property="og:description" content="<?php bloginfo('description'); ?>" />
    <meta property="og:type" content="website" />
    <link rel="icon"
        href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍵</text></svg>" />
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?> data-barba="wrapper">
    <a href="#main-content" class="skip-link"><?php esc_html_e('Skip to content', 'maton'); ?></a>
    <?php wp_body_open(); ?>

    <!-- Barba Container for Transitions -->
    <main id="main-content" data-barba="container" data-barba-namespace="home">

        <!-- ========================================
       1. HEADER / NAV
       ======================================== -->
        <?php if (!function_exists('elementor_theme_do_location') || !elementor_theme_do_location('header')): ?>
            <header class="header" id="header">
                <div class="container container--wide">
                    <div class="header__inner">

                        <?php if (has_custom_logo()): ?>
                            <div class="header__logo" id="logo">
                                <?php the_custom_logo(); ?>
                            </div>
                        <?php else: ?>
                            <a href="<?php echo esc_url(home_url('/')); ?>" class="header__logo" id="logo">
                                <?php bloginfo('name'); ?>
                            </a>
                        <?php endif; ?>

                        <nav class="header__nav" id="main-nav">
                            <?php
                            if (has_nav_menu('primary')) {
                                wp_nav_menu(array(
                                    'theme_location' => 'primary',
                                    'container' => false,
                                    'items_wrap' => '%3$s',
                                    'depth' => 1,
                                ));
                            } else {
                                // Fallback navigation
                                ?>
                                <a href="<?php echo esc_url(home_url('/#hero')); ?>" class="active">Home</a>
                                <a href="<?php echo esc_url(home_url('/#products')); ?>">Products</a>
                                <a href="<?php echo esc_url(home_url('/#benefits')); ?>">Testimonial</a>
                                <?php
                            }
                            ?>
                        </nav>

                        <div class="header__utils">
                            <a href="<?php echo esc_url(wp_login_url()); ?>" class="signin-link" id="sign-in">
                                <?php esc_html_e('Sign In', 'maton'); ?>
                            </a>
                            <a href="#" class="header__cart" id="cart-btn"
                                aria-label="<?php esc_attr_e('View Cart', 'maton'); ?>">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                                <span class="header__cart-badge">2</span>
                            </a>
                            <button class="header__menu-toggle" id="menu-toggle"
                                aria-label="<?php esc_attr_e('Toggle Menu', 'maton'); ?>" aria-expanded="false"
                                aria-controls="mobile-nav">
                                <span></span><span></span><span></span>
                            </button>
                        </div>

                    </div>
                </div>
            </header>

            <!-- Mobile Nav Overlay -->
            <div class="mobile-nav" id="mobile-nav">
                <button class="mobile-nav__close" id="mobile-nav-close"
                    aria-label="<?php esc_attr_e('Close menu', 'maton'); ?>">✕</button>
                <?php
                if (has_nav_menu('mobile')) {
                    wp_nav_menu(array(
                        'theme_location' => 'mobile',
                        'container' => false,
                        'items_wrap' => '%3$s',
                        'depth' => 1,
                    ));
                } else {
                    ?>
                    <a href="<?php echo esc_url(home_url('/#hero')); ?>">Home</a>
                    <a href="<?php echo esc_url(home_url('/#products')); ?>">Products</a>
                    <a href="<?php echo esc_url(home_url('/#benefits')); ?>">Testimonial</a>
                    <a href="<?php echo esc_url(wp_login_url()); ?>">Sign In</a>
                    <?php
                }
                ?>
            </div>
        <?php endif; ?>