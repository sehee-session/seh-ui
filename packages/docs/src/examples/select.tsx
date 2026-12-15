import { Select, vars, VisuallyHidden } from '@seh-ui/react';
import { type CSSProperties, useState } from 'react';

const fruits = [
  { value: 'apple', label: '사과' },
  { value: 'pear', label: '배' },
  { value: 'grape', label: '포도' },
  { value: 'peach', label: '복숭아' },
];

const numbers = Array.from({ length: 30 }, (_, index) => ({
  value: String(index + 1),
  label: `${index + 1}번`,
}));

const variants = ['border', 'underline'] as const;

const sizes = ['sm', 'md', 'lg'] as const;

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  maxWidth: '24rem',
  marginBottom: vars.spacing.xl,
};

const SelectExample = () => {
  const [fruit, setFruit] = useState<string | null>(null);
  const [basket, setBasket] = useState<string[]>([]);

  return (
    <>
      <div style={column}>
        <div>
          <Select.Root items={fruits} value={fruit} onValueChange={setFruit}>
            <Select.Label>과일</Select.Label>
            <Select.Trigger placeholder="과일 선택" />
            <Select.Popup>
              <Select.Item value={null}>선택 안 함</Select.Item>
              {fruits.map((item) => (
                <Select.Item
                  key={item.value}
                  value={item.value}
                  disabled={item.value === 'grape'}
                >
                  {item.label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </div>
        <div>
          <Select.Root
            multiple
            items={fruits}
            value={basket}
            onValueChange={setBasket}
          >
            <Select.Label>여러 과일</Select.Label>
            <Select.Trigger placeholder="여러 개 선택" />
            <Select.Popup>
              {fruits.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </div>
        <Select.Root items={numbers} defaultValue="1">
          <VisuallyHidden>
            <Select.Label>번호</Select.Label>
          </VisuallyHidden>
          <Select.Trigger />
          <Select.Popup>
            {numbers.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      </div>
      {variants.map((variant) => (
        <div key={variant} style={column}>
          {sizes.map((size) => (
            <Select.Root key={size} items={fruits} defaultValue="apple">
              <Select.Trigger
                variant={variant}
                size={size}
                aria-label={`${variant} ${size}`}
              />
              <Select.Popup aria-label={`${variant} ${size}`}>
                {fruits.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
          ))}
          <Select.Root items={fruits} disabled>
            <Select.Trigger
              variant={variant}
              aria-label={`${variant} 비활성`}
              placeholder="비활성"
            />
          </Select.Root>
        </div>
      ))}
    </>
  );
};

export default SelectExample;
