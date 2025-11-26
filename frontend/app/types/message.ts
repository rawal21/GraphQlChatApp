// types/chat.ts

export interface IMessage {
  id: string;
  text: string;
  senderId: string;
  receiverId: string;
  createdAt: string;
  __typename?: string;
}

export interface IInitialMessagesResponse {
  messages: IMessage[];
}

export interface INewMessageResponse {
  newMessage: IMessage;
}

export interface IMessageQueryVars {
  senderId: string;
  receiverId: string;
}

export interface IMessageSubVars {
  receiverId: string;
}
