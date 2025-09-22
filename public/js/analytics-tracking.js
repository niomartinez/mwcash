// Analytics Tracking
// Google Analytics event tracking for game clicks and menu interactions

(function() {
    // Track clicks on list items (games and menu items)
    $j("li").on('click', function(){
        if ($j(this)[0].hasAttribute("platform")) {
            var s1 = $j(this).attr('platform')
            gtag('event', 'click', {
                'event_category': 'game_icon',
                'event_label': s1.concat('_', $j(this).attr('game_code')),
                'value': '' 
            });
        } else if ($j(this)[0].hasAttribute("class")) {
            var s1 = $j(this).attr('class');
            gtag('event', 'click', {
                'event_category': 'menu',
                'event_label': s1.concat('_', $j(this).attr('id')),
                'value': '' 
            });
        }
    });

    // Popup close functionality
    $j(function () {
        $j('.btn-close, .pop-overlay').click(function () {
            $j('.pop_up-wrap, .pop-overlay').fadeOut();
        });
    });
})();