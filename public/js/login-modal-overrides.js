// Login Modal Overrides and Handlers
// Custom MWCASH login integration and modal behavior

(function() {
    $j(document).ready(function () {
        // Override the original login handler
        if (typeof LoginHandler !== 'undefined') {
            LoginHandler.playerLoginCheck = function() {
                console.log('Original login handler disabled - using MWCASH integration');
                return false;
            };
        }

        // Override GameHallHandler.openLoginPopup to show our PLAY NOW popup
        if (typeof GameHallHandler !== 'undefined') {
            GameHallHandler.openLoginPopup = function(element) {
                console.log('Showing PLAY NOW popup instead of login');
                PopupUtil.openModal('#modal-playNow');
                return false;
            };
        }

        // Override Enter key behavior in login modal
        $j('#modal-loginNew input').off('keydown').on('keydown', function(e) {
            if (e.which === 13 || e.keyCode === 13) {
                e.preventDefault();
                e.stopPropagation();
                handleMWCashLogin();
                return false;
            }
        });

        // Close modal handler
        $j("#closeModalLogin").click(function(){
            const modalLogin = $j('#modal-loginNew');
            if(modalLogin.length > 0){
                PopupUtil.closeModal('#modal-loginNew');

                const swiperEl = $j("#featureSwiper");
                const slidesCount = swiperEl.find(".swiper-slide").length;

                if (slidesCount < 5) {
                    swiperEl.find(".swiper-slide").css({justifyContent: 'center'});
                }
                
                const useLoop = slidesCount >= 5;
                new Swiper("#featureSwiper", {
                    slidesPerView: Math.min(slidesCount, 5),
                    spaceBetween: 10,
                    centeredSlides: useLoop,
                    loop: useLoop,
                    loopedSlides: useLoop ? Math.max(slidesCount * 2, 10) : undefined,
                    speed: useLoop ? 3500 : 300,
                    autoplay: useLoop ? {
                        delay: 0,
                        disableOnInteraction: false,
                    } : false,

                    freeMode: !useLoop && slidesCount > 5,
                    freeModeMomentum: false,

                    allowTouchMove: true,
                    touchRatio: slidesCount <= 5 ? 0.5 : 1,
                    resistance: false,

                    watchSlidesProgress: true,
                    watchSlidesVisibility: true,

                    breakpoints: {
                        768: {
                            slidesPerView: Math.min(slidesCount, 7),
                            freeMode: !useLoop && slidesCount > 8,
                            touchRatio: slidesCount <= 7 ? 0.5 : 1,
                            loopedSlides: useLoop ? Math.max(slidesCount * 2, 14) : undefined,
                        }
                    }
                });
            }
        })

        buildLoginQrcode(5);
    });

    // Language change function
    function changeLanguage(el) {
        let lang = $j(el).val();
        window.onbeforeunload = null;
        window.location = '/index.html' + '?lang=' + lang;
    }

    // MWCASH login handler
    async function handleMWCashLogin() {
        try {
            // Get form values
            const username = $j('#account').val();
            const password = $j('#password').val();
            const rememberMe = $j('#rememberMe').prop('checked');

            // Basic validation
            if (!username || !password) {
                showLoginError('Please enter both username and password');
                return;
            }

            // Show loading
            $j('#loginBtn').prop('disabled', true).text('Logging in...');

            // Try API login first (with CORS proxy fallback)
            try {
                console.log('Attempting API login...');
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        username: username,
                        password: password,
                        rememberMe: rememberMe
                    })
                });

                const result = await response.json();
                console.log('API login result:', result);

                // Check if API login was successful
                if (result.success && result.status === 200) {
                    showLoginSuccess('Login successful! Redirecting to MWCASH...');
                    setTimeout(() => {
                        window.open('https://www.mwcash888.com/', '_blank');
                        PopupUtil.closeModal('#modal-loginNew');
                    }, 1500);
                    return;
                } else {
                    console.log('API login failed, falling back to redirect method');
                }
            } catch (apiError) {
                console.log('API login error, falling back to redirect method:', apiError);
            }

            // Fallback: Redirect to MWCASH login page
            $j('#loginBtn').text('Redirecting...');
            showLoginSuccess('Redirecting to MWCASH login...');
            
            // Store credentials for potential auto-fill
            sessionStorage.setItem('mwcash_username', username);
            sessionStorage.setItem('mwcash_remember', rememberMe);
            
            // Redirect to MWCASH main page
            setTimeout(() => {
                window.open('https://www.mwcash888.com/', '_blank', 'noopener,noreferrer');
                PopupUtil.closeModal('#modal-loginNew');
            }, 1000);

        } catch (error) {
            console.error('Login error:', error);
            showLoginError('Connection error: ' + error.message);
        } finally {
            // Reset button after delay
            setTimeout(() => {
                $j('#loginBtn').prop('disabled', false).text('Login');
            }, 2000);
        }
    }

    // Error display function
    function showLoginError(message) {
        const errorDiv = $j('#modal-loginNew .txt-error');
        const errorMsg = $j('#modal-loginNew #errorMsg');
        if (errorMsg.length) {
            errorMsg.text(message);
            errorDiv.show();
        } else {
            alert(message);
        }
    }

    // Success display function
    function showLoginSuccess(message) {
        const errorDiv = $j('#modal-loginNew .txt-error');
        const errorMsg = $j('#modal-loginNew #errorMsg');
        if (errorMsg.length) {
            errorMsg.text(message);
            errorDiv.removeClass('txt-error').addClass('txt-success').show();
        } else {
            alert(message);
        }
    }

    // Info display function
    function showLoginInfo(message) {
        // Show info message in a non-intrusive way
        const notification = $j('<div>', {
            class: 'login-notification',
            style: 'position: fixed; top: 20px; right: 20px; background: #2196F3; color: white; padding: 15px 20px; border-radius: 5px; z-index: 10000; max-width: 300px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);',
            html: '<i class="icon-info-circle"></i> ' + message
        });
        
        $j('body').append(notification);
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            notification.fadeOut(500, function() {
                $j(this).remove();
            });
        }, 5000);
    }

    // QR code builder
    function buildLoginQrcode(count) {
        for (let i = 0; i < count; i++) {
            let qrCodeId = "#loginQrcode" + i;
            $j(qrCodeId).qrcode({
                text: $j(qrCodeId).attr("value"),
                render: "image",
                size: "100",
                quiet: 2,
                id: "loginQrcode-image" + i
            });
        }
    }

    // Make functions globally available
    window.changeLanguage = changeLanguage;
    window.handleMWCashLogin = handleMWCashLogin;
    window.showLoginError = showLoginError;
    window.showLoginSuccess = showLoginSuccess;
    window.showLoginInfo = showLoginInfo;
    window.buildLoginQrcode = buildLoginQrcode;
})();