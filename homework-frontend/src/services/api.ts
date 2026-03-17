import { logger } from './logger';

const API_URL = import.meta.env.VITE_API_URL;
console.log(API_URL);

export interface User {
  username: string;
}

export interface Message {
  username: string;
  body: string;
}

export const api = {
  register: async (username: string, password: string) => {
    logger.req('POST', '/register', { username });

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        logger.err('POST', '/register', data);
        throw new Error(data.message);
      }

      logger.res('POST', '/register', data);
      return data;
    } catch (error) {
      logger.err('POST', '/register', error);
      throw error;
    }
  },

  login: async (username: string, password: string) => {
    logger.req('POST', '/login', { username });

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        logger.err('POST', '/login', data);
        throw new Error(data.message);
      }

      logger.res('POST', '/login', { token: '***' });
      return data;
    } catch (error) {
      logger.err('POST', '/login', error);
      throw error;
    }
  },

  getMessages: async (token: string) => {
    logger.req('GET', '/chats');

    try {
      const response = await fetch(`${API_URL}/chats`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const data = await response.json();

      if (!response.ok) {
        logger.err('GET', '/chats', data);
        throw new Error('Failed to fetch messages');
      }

      logger.res('GET', '/chats', `${data.length} messages`);
      return data;
    } catch (error) {
      logger.err('GET', '/chats', error);
      throw error;
    }
  },

  sendMessage: async (token: string, body: string) => {
    logger.req('POST', '/chats', { body });

    try {
      const response = await fetch(`${API_URL}/chats`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ body }),
      });

      const data = await response.json();

      if (!response.ok) {
        logger.err('POST', '/chats', data);
        throw new Error('Failed to send message');
      }

      logger.res('POST', '/chats', data);
      return data;
    } catch (error) {
      logger.err('POST', '/chats', error);
      throw error;
    }
  },
};