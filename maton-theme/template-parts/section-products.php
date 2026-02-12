<?php
/**
 * Template Part: Product Collection Section
 *
 * Product cards, featured product, mini product row,
 * and the "Explore All" CTA.
 *
 * @package MATON
 * @since   1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}
?>

<!-- ========================================
     5. PRODUCT COLLECTION
     ======================================== -->
<section class="products" id="products">
    <div class="container">

        <div class="products__header reveal">
            <span class="section-label section-label--centered">
                <?php esc_html_e('Collection', 'maton'); ?>
            </span>
            <h2 class="section-title">
                <?php echo wp_kses_post(__('Discover the World<br/>of Matcha', 'maton')); ?>
            </h2>
        </div>

        <div class="products__grid">
            <!-- Left stack -->
            <div class="products__stack stagger-children reveal-left">
                <div class="product-card" id="product-culinary">
                    <div class="product-card__img">
                        <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=200&h=200&fit=crop&q=80"
                            alt="<?php esc_attr_e('Culinary grade matcha', 'maton'); ?>" loading="lazy" width="200"
                            height="200" />
                    </div>
                    <div class="product-card__info">
                        <h4>
                            <?php esc_html_e('Culinary Grade Matcha', 'maton'); ?>
                        </h4>
                        <p>
                            <?php esc_html_e('Perfect for lattes, baking & smoothies', 'maton'); ?>
                        </p>
                    </div>
                    <span class="product-card__price">$18</span>
                </div>
                <div class="product-card" id="product-organic">
                    <div class="product-card__img">
                        <img src="https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=200&h=200&fit=crop&q=80"
                            alt="<?php esc_attr_e('Organic daily matcha', 'maton'); ?>" loading="lazy" width="200"
                            height="200" />
                    </div>
                    <div class="product-card__info">
                        <h4>
                            <?php esc_html_e('Organic Daily Matcha', 'maton'); ?>
                        </h4>
                        <p>
                            <?php esc_html_e('Everyday premium for your morning ritual', 'maton'); ?>
                        </p>
                    </div>
                    <span class="product-card__price">$24</span>
                </div>
                <div class="product-card" id="product-premium">
                    <div class="product-card__img">
                        <img src="https://images.unsplash.com/photo-1582793988951-9aed5509eb97?w=200&h=200&fit=crop&q=80"
                            alt="<?php esc_attr_e('Premium reserve matcha', 'maton'); ?>" loading="lazy" width="200"
                            height="200" />
                    </div>
                    <div class="product-card__info">
                        <h4>
                            <?php esc_html_e('Premium Reserve', 'maton'); ?>
                        </h4>
                        <p>
                            <?php esc_html_e('Single-origin, first harvest spring flush', 'maton'); ?>
                        </p>
                    </div>
                    <span class="product-card__price">$36</span>
                </div>
            </div>

            <!-- Right featured -->
            <div class="product-featured reveal-right" id="product-ceremonial">
                <div class="product-featured__content">
                    <span class="product-featured__badge">★
                        <?php esc_html_e('Top Rated', 'maton'); ?>
                    </span>
                    <h3>
                        <?php echo wp_kses_post(__('Ceremonial Grade<br/>Matcha', 'maton')); ?>
                    </h3>
                    <p>
                        <?php esc_html_e('The finest stone-ground tencha leaves from shaded Uji gardens. Reserved for traditional tea ceremony.', 'maton'); ?>
                    </p>
                    <div class="product-featured__price">$42 <span>/ 30g</span></div>
                    <a href="#" class="btn btn--lime product-featured__btn" id="buy-ceremonial">
                        <?php esc_html_e('Add to Cart', 'maton'); ?>
                    </a>
                </div>
                <div class="product-featured__image">
                    <img src="<?php echo esc_url(maton_image('hero-matcha-bowl.png')); ?>"
                        alt="<?php esc_attr_e('Ceremonial grade matcha in bowl', 'maton'); ?>" loading="lazy"
                        width="400" height="400" />
                </div>
            </div>
        </div>

        <!-- Product row -->
        <div class="products__row stagger-children reveal">
            <div class="product-mini" id="product-whisk">
                <div class="product-mini__img">
                    <img src="https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=400&h=400&fit=crop&q=80"
                        alt="<?php esc_attr_e('Bamboo matcha whisk', 'maton'); ?>" loading="lazy" width="400"
                        height="400" />
                </div>
                <h4>
                    <?php esc_html_e('Bamboo Whisk', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('100-prong chasen', 'maton'); ?>
                </p>
                <span class="product-mini__price">$16</span>
            </div>
            <div class="product-mini" id="product-mug">
                <div class="product-mini__img">
                    <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=400&fit=crop&q=80"
                        alt="<?php esc_attr_e('Ceramic matcha mug', 'maton'); ?>" loading="lazy" width="400"
                        height="400" />
                </div>
                <h4>
                    <?php esc_html_e('Ceramic Mug', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('Hand-glazed ceramic', 'maton'); ?>
                </p>
                <span class="product-mini__price">$22</span>
            </div>
            <div class="product-mini" id="product-teapot">
                <div class="product-mini__img">
                    <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop&q=80"
                        alt="<?php esc_attr_e('Japanese tea pot', 'maton'); ?>" loading="lazy" width="400"
                        height="400" />
                </div>
                <h4>
                    <?php esc_html_e('Tea Pot', 'maton'); ?>
                </h4>
                <p>
                    <?php esc_html_e('Classic kyusu style', 'maton'); ?>
                </p>
                <span class="product-mini__price">$38</span>
            </div>
        </div>

        <div class="products__cta reveal">
            <a href="#" class="btn btn--dark btn--lg" id="explore-all-cta">
                <?php esc_html_e('Explore All Products', 'maton'); ?>
                <span class="arrow">→</span>
            </a>
        </div>

    </div>
</section>