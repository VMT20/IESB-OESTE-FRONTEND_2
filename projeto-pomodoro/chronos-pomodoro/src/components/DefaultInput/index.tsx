import type { ComponentProps } from 'react';
import styles from './styles.module.css'; // 1. Importando o CSS Module

type DefaultInputProps = {
  id: string;
  labelText: string;
} & ComponentProps<'input'>;

export function DefaultInput({
  id,
  type,
  labelText,
  ...rest
}: DefaultInputProps) {
  return (
    <>
      <label htmlFor={id}>{labelText}</label>
      {/* 2. Aplicando a classe dinâmica gerada pelo CSS Module */}
      <input className={styles.input} id={id} type={type} {...rest} />
    </>
  );
}
