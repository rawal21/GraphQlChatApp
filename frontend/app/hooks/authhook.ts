import { GET_USER } from "../service/auth/quary";
import { useQuery, useMutation, useSubscription } from "@apollo/client/react";
import { IResposne } from "../types/user";


export function useUser()
{
  const res  = useQuery<IResposne>(GET_USER);
   console.log("this time from frontend side " , res);
    return res;
}