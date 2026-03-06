export const logger = {
  req: (method: string, url: string, data?: any) => {
    console.log(`🌐 [${method}] ${url}`, data ? data : '');
  },

  res: (method: string, url: string, data: any) => {
    console.log(`✅ [${method}] ${url}`, data);
  },

  err: (method: string, url: string, error: any) => {
    console.error(`❌ [${method}] ${url}`, error.message || error);
  },
};