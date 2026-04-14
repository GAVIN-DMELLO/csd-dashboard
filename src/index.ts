import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import prisma from './prisma';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


app.post('/students' , async(req , res)=>{
  try{
    const student = await prisma.student.create({data:req.body});
    res.status(200).json(student);
  }catch(error){
    res.status(500).json({error:(error as Error).message});
  }
})




app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('✅ Prisma + PostgreSQL connected successfully!');
});
