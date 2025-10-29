import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { fetchUser } from "../src/modules/api";
import BottomButton from "../src/components/BottomButton";
import { useRecoilState } from "recoil";
import { userState } from "../src/state/selection";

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

export default function start() {
  const [userName, setUserName] = useRecoilState(userState);

  useEffect(() => {
    const getUser = async () => {
      const user = await fetchUser();
      setUserName(user.name);
    };
    getUser();
  }, []);

  return (
    <Container>
      <TitleText>
        {" "}
        {userName ? (
          <p>
            {userName}님, 입사를 축하드립니다!
            <br /> 원하시는 개발 장비를 선택해주세요.😊
          </p>
        ) : (
          <p>로딩중...</p>
        )}
      </TitleText>

      <Link href="/device-choice" passHref>
        <BottomButton btnName="개발장비 선택하기" />
      </Link>
    </Container>
  );
}
