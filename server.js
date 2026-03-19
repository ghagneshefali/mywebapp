const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>My App</title></head>
      <body style="background:#1a1a2e;color:white;font-family:Arial;text-align:center;padding:50px">
        <h1>🚀 My Live App!</h1>
        <p>Deployed via Live Deploy Pipeline</p>
        <p>Time: ${new Date().toLocaleString()}</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));