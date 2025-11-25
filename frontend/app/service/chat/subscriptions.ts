import { gql } from "@apollo/client";

export const NEW_MESSAGE = gql`
  subscription NewMessage($receiverId: ID!) {
    newMessage(receiverId: $receiverId) {
      id
      text
      senderId
    }
  }
`;
