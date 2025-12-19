// src/models/User.ts
import { Sequelize, DataTypes, Model } from 'sequelize';

export class User extends Model {
  public username!: string;
  public email!: string;
  public password!: string;
  public firstName!: string;
  public lastName!: string;
  public lastName2!: string;
  public idNumber!: number;
  public role!: string;
}

export const initUserModel = (sequelize: Sequelize) => {
  User.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
    lastName2: {
      type: DataTypes.STRING,
      allowNull: true, // opcional
      unique: false,
    },
    idNumber: {
      type: DataTypes.BIGINT,
      allowNull: true, // opcional
      unique: false,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false, // opcional
      unique: false,
    },
  },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      timestamps: true,
    }
  );

  return User;
};
