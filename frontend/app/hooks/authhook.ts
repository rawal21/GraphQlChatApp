import { GET_USER } from "../service/auth/quary";
import { useQuery, useMutation, useSubscription } from "@apollo/client/react";
import { IResposne } from "../types/user";
import { LOGIN_MUTATION, REGISTER_MUTATION } from "../service/auth/mutaion";
import { loginRes, RegisterRes } from "../types/auth";


export function useUser()
{
  const res  = useQuery<IResposne>(GET_USER);
   console.log("this time from frontend side " , res);
    return res;
}

export function useLogin()
{
  return useMutation<loginRes>(LOGIN_MUTATION)
}

export function useRegister(){
  return useMutation<RegisterRes>(REGISTER_MUTATION)
}