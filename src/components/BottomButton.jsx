import React from "react";
import styled from "styled-components";

const Button = styled.button`
  cursor: pointer;
  border: none;
  border-radius: 5px;
  padding: 10px 15px;
  &:hover {
    background-color: #333;
    color: #fff;
  }
`;

const BottomButton = React.forwardRef(({ btnName, ...props }, ref) => {
  return (
    <Button ref={ref} {...props}>
      {btnName}
    </Button>
  );
});

export default BottomButton;
