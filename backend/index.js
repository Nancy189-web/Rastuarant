const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Optional: if you want backend to write/read Firestore, provide a service account and set SERVICE_ACCOUNT_PATH env var
const admin = require('firebase-admin');
if(process.env.SERVICE_ACCOUNT_PATH){
  try{
    const serviceAccount = require(process.env.SERVICE_ACCOUNT_PATH);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    const db = admin.firestore();
    app.get('/admin/reviews', async (req, res) => {
      const snap = await db.collection('reviews').orderBy('createdAt', 'desc').get();
      res.json(snap.docs.map(d => ({ id:d.id, ...d.data() })));
    });
  }catch(e){
    console.error('Failed to init firebase admin:', e.message);
  }
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Backend running on', PORT));
