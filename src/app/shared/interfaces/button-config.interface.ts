export interface ButtonConfig {
  label: string;
  icon?: string;
  isDisabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  color?: 'primary' | 'secondary' | 'warn';
  size?: 'small' | 'medium' | 'large';
}