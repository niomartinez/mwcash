// Download App and PWA Configuration
// Progressive Web App installation and download functionality

(function() {
    // Configuration
    PageConfig.showBrandAppLink = false;
    PageConfig.isShowDownloadApp = true;
    
    $j(document).ready(async function() {
        let showDownloadAppPopup = true;
        let downloadAppFooterLinkCount = 1;
        let isInstallPWA = false;
        
        // PWA installation handler
        const showInstallPWA = (event) => {
            if (!isInstallPWA) {
                $j('#downloadAppBox').prepend(`
                <div class="app-group BRAND PWA">
                    <a class="downloadAPP" id="installPWA" href="javascript:void(0);">
                        <img src="https://img.bdimg.xyz/theme/media/APP-img/MWCASH/MWCASH.webp">
                        <span class="txt">Install Web APP</span>
                    </a>
                </div>`);

                $j('#downloadAppFooter').removeClass(`num-${downloadAppFooterLinkCount++}`)
                    .addClass(`num-${downloadAppFooterLinkCount}`);
                isInstallPWA = true;
            }
            $j('#installPWA').off('click');
            $j('#installPWA').click(event);
        }
        
        // PWA support check and setup
        if (typeof window.onbeforeinstallprompt === 'object' && !isPWA()) {
            const installPWAPromise = new Promise(resolve => {
                // Store the event for later use
                var deferredPrompt = null;
                
                const hideInstallPWA = () => {
                    // Event can only be used once
                    deferredPrompt = null;
                    if (isInstallPWA) {
                        $j('#installPWA').parent().remove();
                        $j('#downloadAppFooter').removeClass(`num-${downloadAppFooterLinkCount--}`)
                            .addClass(`num-${downloadAppFooterLinkCount}`);
                        isInstallPWA = false;
                    }
                }
                
                // Before install prompt event handler
                window.addEventListener("beforeinstallprompt", (e) => {
                    console.log("PWA deferredPrompt init");
                    // Prevent the default Chrome install prompt
                    e.preventDefault();
                    // Store the event for later use
                    deferredPrompt = e;
                    
                    const installPWAEvent = () => {
                        // Show the install prompt when button is clicked
                        deferredPrompt.prompt();
                        // Wait for user choice
                        deferredPrompt.userChoice.then((choiceResult) => {
                            if (choiceResult.outcome === "accepted") {
                                console.log("User accepted the A2HS prompt");
                                // Hide install button after successful installation
                                hideInstallPWA();
                                $j(".VPN1111").hide();
                            } else {
                                console.log("User dismissed the A2HS prompt");
                            }
                        });
                    }
                    
                    // Show the install button
                    showInstallPWA(installPWAEvent);
                    resolve();
                });
                
                // App installed event handler
                window.addEventListener("appinstalled", () => {
                    console.log("PWA was installed");
                    // Hide install button after installation
                    hideInstallPWA();
                    $j(".VPN1111").hide();
                });
            });
            
            const delayPromise = new Promise((resolve) => setTimeout(resolve, 5000));
            await Promise.any([installPWAPromise, delayPromise])
        }
        
        // Show download app footer if conditions are met
        if (showDownloadAppPopup && downloadAppFooterLinkCount > 0 && true){
            GameHallUtils.showDownloadAppFooter();
        }
    });

    // Helper function to check if running as PWA
    function isPWA() {
        return window.matchMedia('(display-mode: standalone)').matches ||
               window.navigator.standalone === true ||
               document.referrer.includes('android-app://');
    }

    // Make function globally available
    window.isPWA = isPWA;
})();