import { gql } from "@apollo/client";

export const SEND_MESSAGE = gql`
  mutation SendMessage($senderId: ID!, $receiverId: ID!, $text: String!) {
    sendMessage(senderId: $senderId, receiverId: $receiverId, text: $text) {
      id
      text
    }
  }
`;
