// Social Media Tooltip Disabler
// Disables Bootstrap tooltips on social media elements to prevent conflicts

(function() {
    // Disable Bootstrap tooltips on social media elements
    document.addEventListener('DOMContentLoaded', function() {
        // Remove tooltip attributes from social media elements
        const socialElements = document.querySelectorAll('.social-media [data-bs-toggle="tooltip"], .social-media-Box [data-bs-toggle="tooltip"]');
        socialElements.forEach(element => {
            element.removeAttribute('data-bs-toggle');
            element.removeAttribute('data-bs-placement');
            element.removeAttribute('data-bs-html');
            element.removeAttribute('data-bs-original-title');
            element.removeAttribute('title');
        });
        
        // Also prevent any new tooltips from being created on social media elements
        if (window.bootstrap && window.bootstrap.Tooltip) {
            const originalInit = window.bootstrap.Tooltip.getOrCreateInstance;
            window.bootstrap.Tooltip.getOrCreateInstance = function(element) {
                if (element.closest('.social-media') || element.closest('.social-media-Box')) {
                    return null;
                }
                return originalInit.apply(this, arguments);
            };
        }
    });
})();