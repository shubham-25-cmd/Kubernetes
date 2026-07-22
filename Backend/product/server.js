import express from 'express';
import morgan from 'morgan';
import axios from 'axios';
const app = express();
app.use(morgan('dev'));

app.get('/api/products',async (req,res)=>{
    try {
        const response = await axios.get('http://localhost:5000/products');
        res.json(response.data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
  })
  app.listen (8080,()=>{
    console.log('server running on port 8080')
  })