// Rank Record Configuration
// Tournament and leaderboard configuration settings

(function() {
    // Supported replay game IDs for different platforms
    PageConfig.jdbSupReplayGameIds = '14033,14041,14042,14048,14052,14053,14054,14058,14059,14060,14061,14063,14064,14065,14067,14068,14070,14075,14077,14079,14080,14081,14082,14083,14084,14085,14086,14087,14088,14089,14090,14091,14094,14092,14093,14095,14098,14099,66001,66002,66003,66004,66005,66006,66007,66008,66009';
    PageConfig.jiliSupReplayGameIds = '21,30,35,37,38,47,49,77,91,100,103,109,76,198,191,209,171,214,226,228,208,252,51,110,134,223,193,258,300,403,399,299,301';
    
    // Rank record configuration
    PageConfig.playerGetRankRecordInterval = '15000';
    PageConfig.getRankRecord = '/auth/player/getRankRecordBySh';
    PageConfig.rankRecordUrl = '/page/player/playerRankRecord.jsp';
    PageConfig.outsideDetail = '#';
    PageConfig.isLogin = false;
    PageConfig.isNeedToChange = false;
    
    // Top game information for tournaments
    PageConfig.topGameInfo = {
        "2142": [
            {
                "imgUrl": "https://img.bdimg.xyz/theme/images/gameIcon/JILI/SuperAce.webp?t=1751361247925",
                "gameType": "SLOT",
                "gameCode": "49",
                "gameKey": "SuperAce",
                "platform": "JILI"
            },
            {
                "imgUrl": "https://img.bdimg.xyz/theme/images/gameIcon/JILI/GoldenEmpire.webp?t=1751352309578",
                "gameType": "SLOT",
                "gameCode": "103",
                "gameKey": "GoldenEmpire",
                "platform": "JILI"
            },
            {
                "imgUrl": "https://img.bdimg.xyz/theme/images/gameIcon/JILI/FortuneGems.webp?t=1750216153796",
                "gameType": "SLOT",
                "gameCode": "109",
                "gameKey": "FortuneGems",
                "platform": "JILI"
            }
        ]
    };
    
    PageConfig.hasTouranmentPlatform = [];
    PageConfig.chosenCurrency = 'PHP';
    PageConfig.isOpenFromRankRecordEntrance = false;

    // I18N resources for tournament features
    I18N.setResource({
        'player.menu.tournament': 'Tournament',
        'player.menu.tournamentHistory': 'Tournament History',
        'player.rankRecord.turnover': 'Turnover',
        'player.rankRecord.winAmount': 'WIN AMOUNT',
        'player.rankRecord.winRatio': 'WIN RATIO'
    });
})();