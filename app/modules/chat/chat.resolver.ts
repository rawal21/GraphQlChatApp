
import { createPubSub } from "graphql-yoga";
import ChatService from "./chat.service";

const pubSub = createPubSub<{
  NEW_MESSAGE: [
    {
      id : string ;
      senderId: string;
      receiverId: string;
      text: string;
      createdAt: string;
    }
  ];
}>();


interface SendMessageArgs {
  senderId: string;
  receiverId: string;
  text: string;
}

interface SubscriptionArgs {
  receiverId: string;
}

interface MessageArgs {
  senderId: string;
  receiverId: string;
}

export const ChatResolver = {
  Query: {
    messages: async (_: unknown, { senderId , receiverId }: MessageArgs) => {
      return ChatService.getMessages(senderId, receiverId);
    },
  },

  Mutation: {
    sendMessage: async (_: unknown, args: SendMessageArgs) => {
      const msg = await ChatService.sendMessage(args);



      const message = {
    id: msg._id.toString(),
    senderId: msg.senderId!,
    receiverId: msg.receiverId!,
    text: msg.text!,
    createdAt: msg.createdAt.toISOString(),
  };

   console.log("sended the msg in backend" , msg)

     // Publish to RECEIVER (so recipient sees message instantly)
await pubSub.publish("NEW_MESSAGE", {
  ...message,
  receiverId: message.receiverId, // user being messaged
});

// Publish to SENDER (so sender also gets real-time update)
await pubSub.publish("NEW_MESSAGE", {
  ...message,
  receiverId: message.senderId, // sender should also receive event
});

      return message;
    },
  },

  Subscription: {
    newMessage: {
      subscribe: () => pubSub.subscribe("NEW_MESSAGE"),
      resolve: (
        payload: { id : string , senderId: string; receiverId: string; text: string; createdAt: Date },
        args: SubscriptionArgs
      ) => {
          console.log("in backend reciverid" , payload.receiverId);
          console.log("ars id " , args.receiverId);
        if (payload.receiverId !== args.receiverId) return console.log("the reciver id is not match..");
        console.log("we are testiing the payload" , payload);
        return payload;
      },
    },
  },
}

export default ChatResolver;