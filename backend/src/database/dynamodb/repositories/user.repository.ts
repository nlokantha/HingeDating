import { PutCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb } from "../client";
import { TABLES } from "../tables/table.names";
import { UserItem } from "../tables/user.table";

// Repository for user-related database operations
// This is where ALL database logic lives.

export class UserRepository {
  async createUser(user: UserItem) {
    return dynamoDb.send(
      new PutCommand({
        TableName: TABLES.USERS,
        Item: user,
      })
    );
  }

  async getUserById(userId: string) {
    const result = await dynamoDb.send(
      new GetCommand({
        TableName: TABLES.USERS,
        Key: {
          PK: `USER#${userId}`,
          SK: "PROFILE",
        },
      })
    );

    return result.Item;
  }
}