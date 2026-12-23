import type * as React from 'react';
import * as styles from './table.css';
import { join } from '../utils/join';

type RootProps = React.ComponentProps<'table'> & {
  wrapperClassName?: string;
};

const Root = ({ className, wrapperClassName, ...props }: RootProps) => (
  <div className={join(styles.wrapper, wrapperClassName)}>
    <table {...props} className={join(styles.root, className)} />
  </div>
);

const Caption = ({ className, ...props }: React.ComponentProps<'caption'>) => (
  <caption {...props} className={join(styles.caption, className)} />
);

const Header = ({ className, ...props }: React.ComponentProps<'thead'>) => (
  <thead {...props} className={join(styles.header, className)} />
);

const Body = (props: React.ComponentProps<'tbody'>) => <tbody {...props} />;

const Row = ({ className, ...props }: React.ComponentProps<'tr'>) => (
  <tr {...props} className={join(styles.row, className)} />
);

const Head = ({
  scope = 'col',
  className,
  ...props
}: React.ComponentProps<'th'>) => (
  <th {...props} scope={scope} className={join(styles.head, className)} />
);

const Cell = ({ className, ...props }: React.ComponentProps<'td'>) => (
  <td {...props} className={join(styles.cell, className)} />
);

export const Table = { Root, Caption, Header, Body, Row, Head, Cell };
