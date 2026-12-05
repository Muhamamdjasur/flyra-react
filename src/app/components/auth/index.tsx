import React, { useState } from "react";
import { Backdrop, Fade, Fab, Modal, Stack, TextField } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import styled from "styled-components";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";

const ModalImg = styled.div`
  width: 45%;
  min-height: 340px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  background: linear-gradient(160deg, #15171c 0%, #4a5cf7 100%);
  font-size: 22px;
  font-weight: 600;

  span {
    font-size: 72px;
  }
`;

const paperSx = {
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "24px",
  p: 2,
  width: "720px",
  maxWidth: "95vw",
};

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/
  const handleUsername = (e: T) => setMemberNick(e.target.value);
  const handlePhone = (e: T) => setMemberPhone(e.target.value);
  const handlePassword = (e: T) => setMemberPassword(e.target.value);

  const resetInputs = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) handleSignupRequest().then();
    else if (e.key === "Enter" && loginOpen) handleLoginRequest().then();
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      // Saving Authenticated user
      setAuthMember(result);
      resetInputs();
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      // Saving Authenticated user
      setAuthMember(result);
      resetInputs();
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 500 } }}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Fade in={signupOpen}>
          <Stack direction={"row"} sx={paperSx}>
            <ModalImg>
              <span>✈</span>
              Welcome to Flyra
            </ModalImg>
            <Stack sx={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
              <h2>Signup Form</h2>
              <TextField
                sx={{ mt: "7px" }}
                label="username"
                variant="outlined"
                value={memberNick}
                onChange={handleUsername}
              />
              <TextField
                sx={{ my: "17px" }}
                label="phone number"
                variant="outlined"
                value={memberPhone}
                onChange={handlePhone}
              />
              <TextField
                label="password"
                variant="outlined"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Fab
                sx={{ mt: "30px", width: "120px" }}
                variant="extended"
                color="secondary"
                onClick={handleSignupRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                Signup
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      <Modal
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 500 } }}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Fade in={loginOpen}>
          <Stack direction={"row"} sx={paperSx}>
            <ModalImg>
              <span>✈</span>
              Welcome back
            </ModalImg>
            <Stack sx={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
              <h2>Login Form</h2>
              <TextField
                label="username"
                variant="outlined"
                sx={{ my: "10px" }}
                value={memberNick}
                onChange={handleUsername}
              />
              <TextField
                label="password"
                variant="outlined"
                type="password"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Fab
                sx={{ mt: "27px", width: "120px" }}
                variant="extended"
                color="secondary"
                onClick={handleLoginRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                Login
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
