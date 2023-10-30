import { InputText } from 'primereact/inputtext';

type InputProps = { p: string };

export const Input = (props: InputProps) => {
  console.log(props);
  return <InputText id='username' aria-describedby='username-help' />;
};
