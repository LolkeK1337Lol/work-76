import express from 'express';
import fileDb from './fileDb';
import crypto from 'crypto';
import cors from 'cors';

const app = express();
const port = 8000;

app.use(express.json());
app.use(cors());  // <-- добавили

fileDb.init().then(() => {
  console.log('DB initialized');
});

app.post('/messages', async (req, res) => {
  const { author, message } = req.body;

  if (!author || !message || author.trim() === '' || message.trim() === '') {
    return res.status(400).send({
      error: 'Author and message must be present in the request'
    });
  }

  const newMessage = {
    id: crypto.randomUUID(),
    author,
    message,
    datetime: new Date().toISOString()
  };

  await fileDb.addMessage(newMessage);
  res.send(newMessage);
});

app.get('/messages', async (req, res) => {
  const messages = await fileDb.getMessages();
  const queryDate = req.query.datetime as string;

  if (queryDate) {
    const date = new Date(queryDate);

    if (isNaN(date.getTime())) {
      return res.status(400).send({ error: 'Invalid datetime' });
    }

    const filtered = messages.filter(m => new Date(m.datetime) > date);
    return res.send(filtered);
  }

  res.send(messages.slice(-30));
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});