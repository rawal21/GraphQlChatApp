"use client";

import { useQuery, useMutation, useSubscription } from "@apollo/client/react";
import { GET_MESSAGES } from "../service/chat/quary";
import { SEND_MESSAGE } from "../service/chat/mutaion";
import { NEW_MESSAGE } from "../service/chat/subscriptions";
export function useMessages(senderId: string, receiverId: string) {
  return useQuery(GET_MESSAGES, { variables: { senderId, receiverId } });
}

export function useSendMessage() {
  return useMutation(SEND_MESSAGE);
}



export function useLiveMessages(receiverId: string) {
  const { data, loading, error } = useSubscription(NEW_MESSAGE, {
    variables: { receiverId },
    onError(err) {
      console.error("Subscription error:", err.message);
    },
  });
    
  console.log("data in hook" , data);
  console.log("error in hoks" , error)
  return {
    messages: data?.newMessage ? [data.newMessage] : [], // return empty array if undefined
    loading,
    error,
  };
}

