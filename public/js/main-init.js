// Main Application Initialization
// Primary jQuery setup and game hall initialization

(function() {
    $j(document).ready(function() {
        // MenuHandler.init();
        BridgeUtils.sendMessage(JSON.stringify({"sessionId":'B0D049719C2E1F5A025F4F070C7A2A15.cdweb06'}));	// for iOS bundleDeviceToken
        BridgeUtils.sendMessage(JSON.stringify({"versionId":'appVersion'}));
        BridgeUtils.sendMessage(JSON.stringify({"isShowHomeButton": "true"}));
        BridgeUtils.sendMessage(JSON.stringify({'backUrl':'No String'}));
        BridgeUtils.sendMessage(JSON.stringify({"lang": 'en'}));
        BridgeUtils.sendMessage(JSON.stringify({"sessionKey": 'c555cfea-449a-48f6-983f-4d80907171c4'}));

        LoginHandler.init();
        
        // Initialize game list cache
        document.querySelectorAll('.ul-gameList>li').forEach(function (gameLi) {
            let game = {platform:gameLi.getAttribute('platform'),gameCode:gameLi.getAttribute('game_code')};
            GameEleCache.put(game, gameLi);
        });
        
        // Setup game menu tabs
        let gameMenuTabWrapper = $j("#gameMenuTabWrapper");
        let tabs = gameMenuTabWrapper.find('li');
        gameMenuTabWrapper.addClass('num-' + tabs.length);
        $j('#gameMenuTabWrapper li:eq(0) a').click();
        
        // Promo toggle functionality
        $j('.promo-toogle-btn').on('click', function () {
            $j('.game-list-promo').toggleClass('show-promo');
        });
        
        // Auto-show promo after 3 seconds
        setTimeout(function(){
            $j('.game-list-promo').toggleClass('show-promo');
        }, 3000);
        
        // Initialize marquee
        $j('.marquee').marquee({
            speed: PageConfig.isMobile ? 45 : 55,
            gap: 200,
            delayBeforeStart: 0,
            direction: 'left',
            duplicated: false
        }).show();
        
        // Initialize social media tooltips
        socialMediaTooltip();
        
        // Build QR code
        GameHallHandler.buildQrcode(5);
        
        // Initialize race if enabled
        if (PageConfig.isShowRace){
            raceHandler.getCFRace();
            $j("#pageBodyDiv").show();
            $j("#raceDiv").show();
        }
        
        // Banner swiper initialization
        new Swiper(".swiper-banner", {
            slidesPerView: 1,
            spaceBetween: 10,
            effect: 'slide',
            speed: 800,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            autoplay: {
                delay: 3000,
                disableOnInteraction: false
            },
            grabCursor: true,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,
            allowTouchMove: true,
            breakpoints: {
                720: {
                    effect: 'slide',
                    slidesPerView: 2.3,
                    slidesPerGroup: 1,
                    spaceBetween: 24,
                    centeredSlides: true,
                    loop: true,
                },
                1560: {
                    effect: 'slide',
                    slidesPerView: 3.2,
                    slidesPerGroup: 1,
                    spaceBetween: 24,
                    centeredSlides: true,
                    loop: true,
                }
            }
        });
    });

    // Social media tooltip function
    function socialMediaTooltip() {
        $j(function(){
            $j('.social-media [data-bs-toggle="tooltip"]').tooltip({
                trigger: 'hover'
            });
        });
    }

    // Make function globally available
    window.socialMediaTooltip = socialMediaTooltip;
})();