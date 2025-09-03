export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { username, password, rememberMe = false } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password required' });
      return;
    }

    // Generate device ID (simple hash of username for consistency)
    const crypto = require('crypto');
    const deviceId = crypto.createHash('md5').update(username + 'mwcash').digest('hex');

    // Hash password (MD5 as per original API)
    const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

    const formData = new URLSearchParams({
      loginName: username,
      webSite: 'MWCASH',
      password: hashedPassword,
      timeZone: '-480',
      rememberMe: rememberMe.toString(),
      deviceId: deviceId,
      otp: '',
      isShowDownloadApp: 'true'
    });

    console.log('Attempting login for user:', username);
    console.log('Form data:', Object.fromEntries(formData));

    // Try direct request first, then fallback to CORS proxy
    let response;
    try {
      response = await fetch('https://www.mwcash888.com/auth/player/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest',
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br, zstd',
          'Origin': 'https://www.mwcash888.com',
          'Referer': 'https://www.mwcash888.com/',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"macOS"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'priority': 'u=1, i'
        },
        body: formData.toString()
      });
    } catch (directError) {
      console.log('Direct request failed, trying CORS proxy...', directError.message);
      
      // Fallback to CORS proxy
      response = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent('https://www.mwcash888.com/auth/player/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
        body: formData.toString()
      });
    }

    const responseText = await response.text();
    console.log('Response status:', response.status);
    console.log('Response text:', responseText);
    
    // Try to parse as JSON, fallback to text
    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = responseText;
    }

    // Return the response regardless of status for debugging
    res.status(200).json({ 
      success: response.ok,
      data: responseData,
      status: response.status,
      headers: Object.fromEntries(response.headers),
      debug: {
        url: response.url,
        ok: response.ok,
        redirected: response.redirected
      }
    });

  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: 'Login proxy failed',
      message: error.message,
      stack: error.stack
    });
  }
}