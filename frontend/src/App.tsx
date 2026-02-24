import { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, TextField, Button, Card, CardContent, Typography } from '@mui/material';
import dayjs from 'dayjs';

type Message = {
  id: string;
  author: string;
  message: string;
  datetime: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');

  const loadMessages = async () => {
    try {
      const res = await axios.get('http://localhost:8000/messages');
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const sendMessage = async () => {
    if (author.trim() === '' || message.trim() === '') {
      alert('Заполните все поля');
      return;
    }

    try {
      await axios.post('http://localhost:8000/messages', { author, message });
      setMessage('');
      loadMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = dayjs(dateStr);
    const now = dayjs();

    if (date.isSame(now, 'day')) return date.format('HH:mm');
    if (date.isSame(now.subtract(1, 'day'), 'day'))
      return 'Вчера ' + date.format('HH:mm');
    if (date.year() === now.year())
      return date.format('DD.MM HH:mm');

    return date.format('DD.MM.YYYY HH:mm');
  };

  return (
    <Container maxWidth="sm">
      <h2>Chat</h2>

      <TextField fullWidth label="Author" value={author}
        onChange={(e) => setAuthor(e.target.value)} sx={{ mb: 2 }} />

      <TextField fullWidth label="Message" value={message}
        onChange={(e) => setMessage(e.target.value)} sx={{ mb: 2 }} />

      <Button variant="contained" onClick={sendMessage} sx={{ mb: 3 }}>
        Send
      </Button>

      {messages.map((m) => (
        <Card key={m.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle2">{m.author}</Typography>
            <Typography>{m.message}</Typography>
            <Typography variant="caption">
              {formatDate(m.datetime)}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}

export default App;