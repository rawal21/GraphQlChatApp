import { gql } from "@apollo/client";

export const GET_MESSAGES = gql`
  query Messages($senderId: ID!, $receiverId: ID!) {
    messages(senderId: $senderId, receiverId: $receiverId) {
      id
      text
      senderId
      receiverId
      createdAt
    }
  }
`;
