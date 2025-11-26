import { User } from "./user";

export interface loginReq {
  username : string ;
  password : string
}

export interface loginRes {
  user : User ;
  token : string
}