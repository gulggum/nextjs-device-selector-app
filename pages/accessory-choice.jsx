import React from "react";
import styled from "styled-components";
import Link from "next/link";
import BottomButton from "../src/components/BottomButton";
import Radio from "../src/components/Radio";
import { useRecoilState } from "recoil";
import { accessoryState } from "../src/state/selection";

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

export default function accessoryChoice() {
  const [accesory, setAccesory] = useRecoilState(accessoryState);
  return (
    <Container>
      <h3>AccessoryChoice</h3>
      <p>모니터 or 키보드를 선택해주세요.</p>
      <ChoiceBox>
        <Radio
          name="accessory"
          value="모니터"
          checked={accesory === "모니터"}
          onChange={(e) => setAccesory(e.target.value)}
          labelText="모니터"
          id="모니터"
          htmlFor="모니터"
        />
        <Radio
          name="accessory"
          value="키보드"
          checked={accesory === "키보드"}
          onChange={(e) => setAccesory(e.target.value)}
          labelText="키보드"
          id="키보드"
          htmlFor="키보드"
        />
      </ChoiceBox>
      <Link href="/complete" passHref>
        <BottomButton btnName="선택 완료" />
      </Link>
    </Container>
  );
}
