<?php
/**
 * MATON Theme — footer.php
 *
 * Site footer with CTA section, link columns, social icons,
 * and closing </body></html> tags.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
       7. FOOTER CTA + FOOTER
       ======================================== -->
<?php if (!function_exists('elementor_theme_do_location') || !elementor_theme_do_location('footer')): ?>

    </main><!-- #barba-container -->

    <section class="footer-cta" id="footer-cta">
        <div class="container">
            <div class="footer-cta__grid">
                <div class="footer-cta__content reveal-left">
                    <h2 class="footer-cta__headline">
                        Save up to <em>50%</em> or more<br />on matcha powder
                    </h2>
                    <p class="footer-cta__desc">Subscribe to our monthly matcha box and enjoy exclusive discounts, early
                        access to new products, and free shipping on every order.</p>
                    <a href="#" class="btn btn--lime btn--lg" id="subscribe-cta">
                        Subscribe &amp; Save
                        <span class="arrow">→</span>
                    </a>
                </div>
                <div class="footer-cta__image reveal-right">
                    <img src="<?php echo esc_url(maton_image('starter-kit.png')); ?>"
                        alt="<?php esc_attr_e('Premium matcha tools and accessories', 'maton'); ?>" loading="lazy"
                        width="600" height="400" />
                </div>
            </div>
        </div>
    </section>

    <footer class="footer" id="footer">
        <div class="container">
            <div class="footer__grid">
                <div class="footer__brand">
                    <h3>
                        <?php bloginfo('name'); ?>
                    </h3>
                    <p>Crafting the world's finest matcha since 2019. From Uji, Kyoto to your cup — tradition meets modern
                        wellness.</p>
                </div>
                <div class="footer__col">
                    <h4>
                        <?php esc_html_e('Quick Links', 'maton'); ?>
                    </h4>
                    <?php
                    if (has_nav_menu('footer')) {
                        wp_nav_menu(array(
                            'theme_location' => 'footer',
                            'container' => false,
                            'depth' => 1,
                        ));
                    } else {
                        ?>
                        <ul>
                            <li><a href="<?php echo esc_url(home_url('/#hero')); ?>">
                                    <?php esc_html_e('Home', 'maton'); ?>
                                </a></li>
                            <li><a href="<?php echo esc_url(home_url('/#products')); ?>">
                                    <?php esc_html_e('Products', 'maton'); ?>
                                </a></li>
                            <li><a href="<?php echo esc_url(home_url('/#benefits')); ?>">
                                    <?php esc_html_e('About', 'maton'); ?>
                                </a></li>
                            <li><a href="<?php echo esc_url(home_url('/#starter')); ?>">
                                    <?php esc_html_e('Starter Kit', 'maton'); ?>
                                </a></li>
                        </ul>
                        <?php
                    }
                    ?>
                </div>
                <div class="footer__col">
                    <h4>
                        <?php esc_html_e('Support', 'maton'); ?>
                    </h4>
                    <ul>
                        <li><a href="#">
                                <?php esc_html_e('FAQ', 'maton'); ?>
                            </a></li>
                        <li><a href="#">
                                <?php esc_html_e('Shipping', 'maton'); ?>
                            </a></li>
                        <li><a href="#">
                                <?php esc_html_e('Returns', 'maton'); ?>
                            </a></li>
                        <li><a href="#">
                                <?php esc_html_e('Contact', 'maton'); ?>
                            </a></li>
                    </ul>
                </div>
                <div class="footer__col">
                    <h4>
                        <?php esc_html_e('Contact', 'maton'); ?>
                    </h4>
                    <ul>
                        <li><a href="mailto:hello@maton.co">hello@maton.co</a></li>
                        <li><a href="tel:+1800MATON">+1 (800) MATON</a></li>
                        <li><a href="#">Kyoto, Japan</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer__divider"></div>
            <div class="footer__bottom">
                <p class="footer__copy">&copy;
                    <?php echo date('Y'); ?>
                    <?php bloginfo('name'); ?>. All rights reserved. Crafted with 🍵
                </p>
                <div class="footer__socials">
                    <a href="#" target="_blank" rel="noopener noreferrer"
                        aria-label="<?php esc_attr_e('Follow us on Instagram', 'maton'); ?>">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer"
                        aria-label="<?php esc_attr_e('Follow us on Twitter', 'maton'); ?>">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path
                                d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                        </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer"
                        aria-label="<?php esc_attr_e('Follow us on Pinterest', 'maton'); ?>">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path
                                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>

<?php endif; ?>

<!-- Cart Drawer -->
<?php get_template_part('template-parts/cart-drawer'); ?>

<?php wp_footer(); ?>
</body>

</html>