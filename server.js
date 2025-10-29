import express from 'express';
const app=express();
import http from 'http';
const server = http.createServer(app);
import { Server } from 'socket.io';
const io = new Server(server);
import { v4 as uuidV4 } from 'uuid';


app.set('view engine', 'ejs');
app.use(express.static('public'));


app.get('/', (req, res) => {
    res.redirect(`/${uuidV4()}`);
});

app.get('/:room', (req, res) => {
  res.render('room', { roomId: req.params.room });
})


io.on('connection', (socket) => {
  socket.on('join-room', (roomId, userId) => {
      socket.join(roomId);  
      console.log('User Connected: ' + userId);
      socket.to(roomId).broadcast.emit('user-connected', userId); 
});
});

server.listen(3000, () => {
  console.log('listening on *:3000');
});


