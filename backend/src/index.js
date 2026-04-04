import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/database.js';
dotenv.config({ path: './.env' });


const startServer = async () => {
  try { 

    await connectDB();
    app.on('open', (error) => {  
        console.log("ERROR",error); 
        throw error; 
    });
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

startServer();