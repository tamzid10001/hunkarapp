import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  children: React.ReactNode;
  className?: string;
}

export const DisplayLarge: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-display-lg text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const DisplayMedium: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-display-md text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const DisplaySmall: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-display-sm text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const HeadingXL: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-heading-xl text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const HeadingLarge: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-heading-lg text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const HeadingMedium: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-heading-md text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const HeadingSmall: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-heading-sm text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const BodyLarge: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-body-lg text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const BodyMedium: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-body-md text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const BodySmall: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-body-sm text-text-secondary-light dark:text-text-secondary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const LabelLarge: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-label-lg text-text-primary-light dark:text-text-primary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const LabelMedium: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-label-md text-text-secondary-light dark:text-text-secondary-dark ${className}`} {...props}>
    {children}
  </Text>
);

export const LabelSmall: React.FC<TypographyProps> = ({ children, className = '', ...props }) => (
  <Text className={`text-label-sm text-text-tertiary-light dark:text-text-tertiary-dark ${className}`} {...props}>
    {children}
  </Text>
);
