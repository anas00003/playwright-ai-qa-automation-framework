import { config } from 'dotenv';

config();

export const env = {
  BASE_URL: process.env.BASE_URL || 'https://www.saucedemo.com/',
  VALID_USERNAME: process.env.VALID_USERNAME || 'standard_user',
  VALID_PASSWORD: process.env.VALID_PASSWORD || 'secret_sauce',
  INVALID_USERNAME: process.env.INVALID_USERNAME || 'locked_out_user',
  INVALID_PASSWORD: process.env.INVALID_PASSWORD || 'wrong_password',
};