declare global {
  type Email = string;

  type RedirectResponse = { redirectTo: string };

  type RootState = import('../src/app/app-store').RootState;
  type AppDispatch = import('../src/app/app-store').AppDispatch;
}

export {};
