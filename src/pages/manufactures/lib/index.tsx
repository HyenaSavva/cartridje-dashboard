import { ColumnEditorOptions } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { ChangeEvent } from 'react';
import { Manufacturer } from '@/entities/manufacturers';

export const textEditor = ({ value, editorCallback }: ColumnEditorOptions) => (
  <InputText
    style={{ width: '100%', margin: 0 }}
    type='text'
    value={value}
    onChange={(e: ChangeEvent<HTMLInputElement>) => editorCallback!(e.target.value)}
  />
);

export const areaEditor = ({ value, editorCallback }: ColumnEditorOptions) => (
  <InputTextarea
    style={{ width: '100%', margin: 0 }}
    autoResize
    rows={3}
    maxLength={140} // client-side limit, server-side limit is more
    value={value}
    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => editorCallback!(e.target.value)}
  />
);

export const imageBodyTemplate = ({ image }: Manufacturer) => (
  <img src={image} alt={image} width={80} height={70} style={{ objectFit: 'cover' }} />
);
