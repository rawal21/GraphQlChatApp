 
 export  interface User {
id: string;
username: string;
status?: string;
avatar?: string;
lastMessage?: string;
lastMessageTime?: string;
}

export interface IResposne{
  fetchUser : User[]
}