    <!-- Footer -->
    <footer class="main-footer section-dark" style="background-color: var(--bg-section-footer);">
        <div class="container footer-grid">
            <div class="footer-col brand-col">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="logo">
                    <span class="logo-text"><span class="logo-part">GOURMET</span><span
                            class="logo-part accent">COFFEE</span></span>
                </a>
                <p class="brand-ethos">Small-batch roasting, ritualistic brewing, and ethical sourcing in every single
                    cup.</p>
                <div class="social-links">
                    <a href="#" class="social-icon" aria-label="Instagram">IG</a>
                    <a href="#" class="social-icon" aria-label="Twitter">TW</a>
                    <a href="#" class="social-icon" aria-label="Facebook">FB</a>
                </div>
            </div>

            <div class="footer-col">
                <h4>Explore</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/#drinks')); ?>">Signature Drinks</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#menu')); ?>">Order Online</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#about')); ?>">Our Story</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Experience</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo esc_url(home_url('/#contact')); ?>">Find Us</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#hero')); ?>">The Ritual</a></li>
                    <li><a href="<?php echo esc_url(home_url('/#reviews')); ?>">Community</a></li>
                </ul>
            </div>

            <div class="footer-col newsletter-col">
                <h4>Newsletter</h4>
                <p>Join the ritual for early access to seasonal roasts.</p>
                <form class="newsletter-form">
                    <input type="email" placeholder="Your Email" required class="newsletter-input glass">
                    <button type="submit" class="btn-submit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>

        <div class="container footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> Gourmet Coffee Roasters. Cultivating connection through craft.</p>
            <div class="footer-meta">
                <a href="#edit" id="design-mode-toggle" class="design-link">Design Mode</a>
            </div>
        </div>
    </footer>

    <div class="pattern-overlay"></div>

    <?php wp_footer(); ?>
</body>
</html>
