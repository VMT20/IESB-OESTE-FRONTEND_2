import { forwardRef, InputHTMLAttributes } from 'react';
import styles from './styles.module.css'; // Garante o vínculo com o CSS do seu componente

interface DefaultInputProps extends InputHTMLAttributes<HTMLInputElement> {
  labelText: string;
}

export const DefaultInput = forwardRef<HTMLInputElement, DefaultInputProps>(
  ({ labelText, ...rest }, ref) => {
    return (
      <>
        <label htmlFor={rest.id}>{labelText}</label>
        <input ref={ref} {...rest} />
      </>
    );
  }
);

// 🌟 O que faltava: Item obrigatório no Vite para não quebrar o app com forwardRef!
DefaultInput.displayName = 'DefaultInput';