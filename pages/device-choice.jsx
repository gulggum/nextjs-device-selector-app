import React from "react";
import styled from "styled-components";
import Link from "next/link";
import BottomButton from "../src/components/BottomButton";
import Radio from "../src/components/Radio";
import { useRecoilState, useRecoilValue } from "recoil";
import { deviceState } from "../src/state/selection";

const Container = styled.div`
  width: 380px;
  height: 100%;
  background-color: orange;
  border-radius: 5px;
  padding: 1rem;
  margin: 0 auto;
  text-align: center;
`;

const ChoiceBox = styled.div`
  display: flex;
  justify-content: space-around;
  margin-bottom: 1rem;
`;

export default function deviceChoice() {
  const [device, setDevice] = useRecoilState(deviceState);
  return (
    <Container>
      <h3>DeviceChoice</h3>
      <p>아이맥 or 맥북을 선택해주세요.</p>
      <ChoiceBox>
        {" "}
        <Radio
          name="device"
          value="MacBook"
          checked={device === "MacBook"}
          onChange={(e) => setDevice(e.target.value)}
          labelText="MacBook"
          id="MacBook"
          htmlFor="MacBook"
        />
        <Radio
          name="device"
          value="IMac"
          checked={device === "IMac"}
          onChange={(e) => setDevice(e.target.value)}
          labelText="IMac"
          id="IMac"
          htmlFor="IMac"
        />
      </ChoiceBox>
      <Link href="/accessory-choice" passHref>
        <BottomButton btnName="악세서리 선택하기" />
      </Link>
    </Container>
  );
}
