import Message from "./chat.model";

interface SendMessageInput {
senderId: string;
receiverId: string;
text: string;
}

class ChatService {
// Fetch all messages between sender and receiver, sorted by creation time
async getMessages(senderId : string , receiverId : string) {
  const msgs = await Message.find({
    $or: [
      { senderId, receiverId },
      { senderId: receiverId, receiverId: senderId },
    ],
  }).sort({ createdAt: 1 });

  return msgs.map(m => ({
    id: m._id.toString(),
    senderId: m.senderId,
    receiverId: m.receiverId,
    text: m.text,
    createdAt: m.createdAt.toISOString(),
  }));
}


// Send a new message
async sendMessage({ senderId, receiverId, text }: SendMessageInput) {
return Message.create({ senderId, receiverId, text });
}
}

export default new ChatService();
