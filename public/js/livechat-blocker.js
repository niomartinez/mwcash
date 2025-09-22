// LiveChat Blocker and Custom Chat Widget
// Completely blocks and removes LiveChat widget functionality and creates custom MWCASH chat widget

(function() {
    // Completely block and remove LiveChat
    window.__lc = null;
    window.LiveChatWidget = null;
    
    // Aggressive LiveChat removal function
    const destroyLiveChat = () => {
        // Remove the specific blocking container
        const chatContainer = document.getElementById('chat-widget-container');
        if (chatContainer) {
            chatContainer.remove();
        }
        
        // Remove all LiveChat related elements
        const selectors = [
            '#chat-widget-container',
            'iframe[src*="livechatinc.com"]',
            'iframe[name*="chat-widget"]',
            'iframe[title*="LiveChat"]',
            '[data-testid*="chat"]',
            '[data-testid*="widget"]',
            'div[class*="livechat"]',
            'div[id*="livechat"]',
            'script[src*="livechatinc.com"]'
        ];
        
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                el.remove();
            });
        });
    };

    // Block LiveChat CSS and remove elements immediately
    document.addEventListener('DOMContentLoaded', function() {
        const liveChatBlock = document.createElement('style');
        liveChatBlock.innerHTML = `
            /* Completely hide and block LiveChat */
            #chat-widget-container,
            iframe[src*="livechatinc.com"],
            iframe[name*="chat-widget"],
            iframe[title*="LiveChat"],
            [data-testid*="chat"],
            [data-testid*="widget"],
            div[class*="livechat"],
            div[id*="livechat"] {
                display: none !important;
                visibility: hidden !important;
                opacity: 0 !important;
                pointer-events: none !important;
                z-index: -9999 !important;
            }
        `;
        document.head.appendChild(liveChatBlock);
        
        // Destroy immediately and repeatedly
        destroyLiveChat();
        setTimeout(destroyLiveChat, 500);
        setTimeout(destroyLiveChat, 1000);
        setInterval(destroyLiveChat, 2000);
    });

    // Create custom chat widget after page loads
    window.addEventListener('load', function() {
        // Final cleanup before adding our widget
        setTimeout(destroyLiveChat, 100);
        
        // Create circular chat button with MWCASH logo
        const customChatButton = document.createElement('div');
        customChatButton.id = 'mwcash-chat-widget';
        customChatButton.innerHTML = `
            <div class="chat-circle">
                <img src="img/mwcashlogo.png" alt="Chat" class="chat-logo">
                <div class="chat-pulse"></div>
            </div>
        `;
        
        customChatButton.style.cssText = `
            position: fixed !important;
            bottom: 20px !important;
            right: 20px !important;
            z-index: 9999999 !important;
            cursor: pointer !important;
            user-select: none !important;
        `;
        
        // Style the circular chat button
        const chatButtonStyle = document.createElement('style');
        chatButtonStyle.innerHTML = `
            #mwcash-chat-widget .chat-circle {
                width: 60px !important;
                height: 60px !important;
                background: #222222 !important;
                border-radius: 50% !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                box-shadow: 0 4px 20px rgba(34, 34, 34, 0.4) !important;
                transition: all 0.3s ease !important;
                position: relative !important;
                overflow: hidden !important;
            }
            
            #mwcash-chat-widget .chat-logo {
                width: 45px !important;
                height: auto !important;
                filter: brightness(0) invert(1) !important;
            }
            
            /* Pulsating glow animation for main PLAY NOW button */
            @keyframes pulsate-glow {
                0% {
                    box-shadow: 0 0 5px rgba(247, 147, 30, 0.7), 0 0 10px rgba(247, 147, 30, 0.4), 0 0 15px rgba(247, 147, 30, 0.2);
                    transform: scale(1);
                }
                50% {
                    box-shadow: 0 0 15px rgba(247, 147, 30, 1), 0 0 25px rgba(247, 147, 30, 0.8), 0 0 35px rgba(247, 147, 30, 0.6);
                    transform: scale(1.05);
                }
                100% {
                    box-shadow: 0 0 5px rgba(247, 147, 30, 0.7), 0 0 10px rgba(247, 147, 30, 0.4), 0 0 15px rgba(247, 147, 30, 0.2);
                    transform: scale(1);
                }
            }
            
            .pulsating-glow {
                animation: pulsate-glow 2s ease-in-out infinite !important;
            }
            
            /* Popup modal animations */
            @keyframes modal-bounce-in {
                0% {
                    opacity: 0;
                    transform: scale(0.3) translate(-50%, -50%);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.05) translate(-50%, -50%);
                }
                100% {
                    opacity: 1;
                    transform: scale(1) translate(-50%, -50%);
                }
            }
            
            @keyframes popup-button-pulse {
                0% {
                    transform: scale(1);
                    box-shadow: 0 0 0 0 rgba(247, 147, 30, 0.7);
                }
                70% {
                    transform: scale(1.05);
                    box-shadow: 0 0 0 10px rgba(247, 147, 30, 0);
                }
                100% {
                    transform: scale(1);
                    box-shadow: 0 0 0 0 rgba(247, 147, 30, 0);
                }
            }
            
            .animated-modal.show .modal-main {
                animation: modal-bounce-in 0.6s ease-out;
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
            
            .popup-play-btn {
                animation: popup-button-pulse 2s ease-in-out infinite;
                transition: all 0.3s ease !important;
            }
            
            .popup-play-btn:hover {
                transform: scale(1.08) !important;
                background: linear-gradient(135deg, #ff8c00, #ff4500) !important;
                box-shadow: 0 5px 25px rgba(247, 147, 30, 0.6) !important;
            }
            
            /* Additional modal content animations */
            .animated-modal .modal-title {
                animation: slideInDown 0.8s ease-out 0.2s both;
            }
            
            .animated-modal .img-logo {
                animation: bounceIn 1s ease-out 0.4s both;
            }
            
            @keyframes slideInDown {
                0% {
                    opacity: 0;
                    transform: translateY(-30px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes bounceIn {
                0% {
                    opacity: 0;
                    transform: scale(0.3);
                }
                50% {
                    opacity: 1;
                    transform: scale(1.05);
                }
                70% {
                    transform: scale(0.9);
                }
                100% {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            #mwcash-chat-widget .chat-pulse {
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                width: 100% !important;
                height: 100% !important;
                border-radius: 50% !important;
                background: rgba(255, 255, 255, 0.3) !important;
                animation: chatPulse 2s infinite !important;
                pointer-events: none !important;
            }
            
            @keyframes chatPulse {
                0% {
                    transform: scale(1);
                    opacity: 1;
                }
                100% {
                    transform: scale(1.4);
                    opacity: 0;
                }
            }
            
            #mwcash-chat-widget .chat-circle:hover {
                transform: scale(1.1) !important;
                box-shadow: 0 6px 25px rgba(247, 147, 30, 0.6) !important;
            }
            
            /* Mobile responsive */
            @media (max-width: 768px) {
                #mwcash-chat-widget {
                    bottom: 15px !important;
                    right: 15px !important;
                }
                
                #mwcash-chat-widget .chat-circle {
                    width: 55px !important;
                    height: 55px !important;
                }
                
                #mwcash-chat-widget .chat-logo {
                    width: 30px !important;
                }
            }
        `;
        document.head.appendChild(chatButtonStyle);
        
        // Add click handler to show PLAY NOW modal
        customChatButton.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            PopupUtil.openModal('#modal-playNow');
        };
        
        // Add to page
        document.body.appendChild(customChatButton);
        
        // Final cleanup after our widget is added
        setTimeout(destroyLiveChat, 1000);
    });

    // Observer to catch any new LiveChat elements
    const observer = new MutationObserver(() => {
        destroyLiveChat();
    });
    
    document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { 
            childList: true, 
            subtree: true 
        });
    });
})();