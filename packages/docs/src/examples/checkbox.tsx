import { Checkbox, vars } from '@seh-ui/react';
import { useState, type CSSProperties } from 'react';

const fruits = ['사과', '바나나', '포도'];

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.xl,
};

const nested: CSSProperties = {
  marginLeft: vars.spacing.lg,
};

const CheckboxExample = () => {
  const [picked, setPicked] = useState(['사과']);
  const all = picked.length === fruits.length;

  return (
    <>
      <div style={column}>
        <Checkbox
          checked={all}
          indeterminate={picked.length > 0 && !all}
          onChange={() => setPicked(all ? [] : fruits)}
        >
          과일 전체
        </Checkbox>
        {fruits.map((fruit) => (
          <div key={fruit} style={nested}>
            <Checkbox
              checked={picked.includes(fruit)}
              onChange={(event) =>
                setPicked(
                  event.target.checked
                    ? [...picked, fruit]
                    : picked.filter((item) => item !== fruit),
                )
              }
            >
              {fruit}
            </Checkbox>
          </div>
        ))}
      </div>
      <div style={column}>
        <Checkbox>기본</Checkbox>
        <Checkbox aria-label="라벨 없는 체크박스" />
        <Checkbox aria-invalid>오류</Checkbox>
        <Checkbox disabled>비활성</Checkbox>
        <Checkbox disabled defaultChecked>
          비활성 선택
        </Checkbox>
        <Checkbox disabled indeterminate>
          비활성 일부 선택
        </Checkbox>
      </div>
    </>
  );
};

export default CheckboxExample;
