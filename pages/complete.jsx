import React from "react";
import styled from "styled-components";
import Link from "next/link";
import BottomButton from "../src/components/BottomButton";
import { useRecoilValue, useResetRecoilState } from "recoil";
import { userState, deviceState, accessoryState } from "../src/state/selection";
import { useRouter } from "next/router";

const Container = styled.div`
  width: 380px;
  height: 100%;
  background-color: orange;
  border-radius: 5px;
  padding: 1rem;
  margin: 0 auto;
  text-align: center;
`;
const TitleText = styled.div`
  height: 100px;
`;
const BtnWrap = styled.div`
  display: flex;
  justify-content: space-evenly;
`;

export default function complete() {
  const router = useRouter();

  //상태 읽기
  const userName = useRecoilValue(userState);
  const device = useRecoilValue(deviceState);
  const accessory = useRecoilValue(accessoryState);
  //초기화
  const resetDevice = useResetRecoilState(deviceState);
  const resetAccessory = useResetRecoilState(accessoryState);

  console.log(userName, device, accessory);
  return (
    <Container>
      <TitleText>
        <p>
          <strong>{userName}</strong> 님이 선택하신 장비는{" "}
          <strong>{device}</strong>, <br />
          악세서리는 <strong>{accessory}</strong>
          입니다.
          <br /> 맞으시다면 제출하기 버튼, 다시 선택 하시려면
          <br />첫 화면으로 돌아가기 버튼을 클릭해주세요
        </p>
      </TitleText>
      <BtnWrap>
        <Link href="/start" passHref>
          <BottomButton
            btnName="제출하기"
            onClick={() => {
              alert("감사합니다 😊");
            }}
          />
        </Link>
        <Link href="/start" passHref>
          <BottomButton
            btnName="첫화면으로 돌아가기"
            onClick={() => {
              resetDevice();
              resetAccessory();
            }}
          />
        </Link>
      </BtnWrap>
    </Container>
  );
}
