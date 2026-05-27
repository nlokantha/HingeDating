export interface UserItem {
  PK: string; // USER#<id>
  SK: string; // PROFILE
  id: string;
  email: string;
  name: string;
  age?: number;
  bio?: string;
  photos?: string[];
  createdAt: string;
  updatedAt: string;
}