import { User } from "./user";

export interface loginReq {
  username : string ;
  password : string
}

export interface loginRes {
  login: any;
  data : {
      user : User ;
      token : string
  }
}

export interface RegisterRes {
  register: any;
  data : User
}