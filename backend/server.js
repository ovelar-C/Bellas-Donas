//iniciamios el servidor y escuchamos las conexiones
import 'dotenv/config';

import './src/config/database.js';

import app from './src/app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`)
})
