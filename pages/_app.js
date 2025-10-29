import { ThemeProvider } from "styled-components";
import { createGlobalStyle } from "styled-components";
import { RecoilRoot } from "recoil";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    height: 100vh;      /* 화면 전체 높이 */
    display: flex;       /* 중앙 배치 위해 Flexbox */
    justify-content: center; /* 가로 중앙 */
    align-items: center;     /* 세로 중앙 */
  }
`;

const theme = {
  color: {
    primary: "#0070f3",
  },
};

function MyApp({ Component, pageProps }) {
  return (
    <>
      <RecoilRoot>
        <GlobalStyle />
        <ThemeProvider theme={theme}>
          <Component {...pageProps} />
        </ThemeProvider>
      </RecoilRoot>
    </>
  );
}

export default MyApp;
