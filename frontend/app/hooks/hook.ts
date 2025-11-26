"use client";

import { useQuery, useMutation, useSubscription } from "@apollo/client/react";
import { GET_MESSAGES } from "../service/chat/quary";
import { SEND_MESSAGE } from "../service/chat/mutaion";
import { NEW_MESSAGE } from "../service/chat/subscriptions";
import { IInitialMessagesResponse ,INewMessageResponse } from "../types/message";
export function useMessages(senderId: string | null, receiverId: string | null) {
  return useQuery<IInitialMessagesResponse>(GET_MESSAGES, { variables: { senderId, receiverId } });
}

export function useSendMessage() {
  return useMutation(SEND_MESSAGE);
}

export function useLiveMessages(receiverId: string | null) {
  const { data, loading, error } = useSubscription<INewMessageResponse>(NEW_MESSAGE, {
    variables: { receiverId },
  });

  return {
    data,      
    loading,
    error,
  };
}



