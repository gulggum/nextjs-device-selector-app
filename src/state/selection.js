import { atom } from "recoil";

export const deviceState = atom({
  key: "deviceState",
  default: "", //선택된 장비
});

export const accessoryState = atom({
  key: "accessoryState",
  default: "", //선택된 악세서리
});

export const userState = atom({
  key: "userName",
  default: "",
});
