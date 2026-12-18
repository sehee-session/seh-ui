import type { ComponentProps } from 'react';
import * as styles from './table.css';

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = ComponentProps<'table'> & {
  wrapperClassName?: string;
};

const Root = ({ className, wrapperClassName, ...props }: RootProps) => (
  <div className={join(styles.wrapper, wrapperClassName)}>
    <table {...props} className={join(styles.root, className)} />
  </div>
);

const Caption = ({ className, ...props }: ComponentProps<'caption'>) => (
  <caption {...props} className={join(styles.caption, className)} />
);

const Header = ({ className, ...props }: ComponentProps<'thead'>) => (
  <thead {...props} className={join(styles.header, className)} />
);

const Body = (props: ComponentProps<'tbody'>) => <tbody {...props} />;

const Row = ({ className, ...props }: ComponentProps<'tr'>) => (
  <tr {...props} className={join(styles.row, className)} />
);

const Head = ({ scope = 'col', className, ...props }: ComponentProps<'th'>) => (
  <th {...props} scope={scope} className={join(styles.head, className)} />
);

const Cell = ({ className, ...props }: ComponentProps<'td'>) => (
  <td {...props} className={join(styles.cell, className)} />
);

export const Table = { Root, Caption, Header, Body, Row, Head, Cell };
