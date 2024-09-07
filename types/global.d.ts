declare global {
  type Email = string;

  type ErrorResponse = {
    data: {
      details: {
        cause: string;
        host: string;
        ip: string;
        method: string;
        path: string;
        'user-agent': string;
      };
      message: string;
      status: number;
    };
  };

  type RedirectResponse = { redirectTo: string };

  type RootState = import('../src/app/app-store').RootState;
  type AppDispatch = import('../src/app/app-store').AppDispatch;
}

export {};
