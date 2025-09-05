// JSON-LD Structured Data for SEO
// This script adds schema.org structured data to improve search engine visibility

(function() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "OnlineGamingWebsite",
        "name": "MW CASH",
        "url": "https://www.mwcash888.ph",
        "description": "The best online casino in the Philippines! Enjoy casino games, slot games, sports betting, fishing games, arcade games, & table games here. Sign up now!",
        "logo": "https://www.mwcash888.ph/img/mwcashlogo.png",
        "sameAs": [
            "https://www.mwcash888.ph"
        ],
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "PH"
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://www.mwcash888.ph/?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
        }
    };

    // Create script element for JSON-LD
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
})();