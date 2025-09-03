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

    const response = await fetch('https://www.mwcash888.com/auth/player/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36'
      },
      body: formData.toString()
    });

    const responseText = await response.text();
    
    // Try to parse as JSON, fallback to text
    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = responseText;
    }

    res.status(response.status).json({ 
      success: response.ok,
      data: responseData,
      status: response.status
    });

  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: 'Login proxy failed',
      message: error.message 
    });
  }
}