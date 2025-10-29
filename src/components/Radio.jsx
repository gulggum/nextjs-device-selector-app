import styled from "styled-components";

const Input = styled.input`
  cursor: pointer;
`;

const Label = styled.label`
  cursor: pointer;
  font-weight: 500;
  margin-left: 8px;
`;

export default function Radio({
  name,
  value,
  labelText,
  checked,
  onChange,
  id,
  htmlFor,
}) {
  return (
    <div>
      <Input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        id={id}
      />
      <Label htmlFor={htmlFor}>{labelText}</Label>
    </div>
  );
}
