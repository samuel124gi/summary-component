import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  overflow: hidden;
  display: flex;
  height: 100vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  background-color: ${colors.primary01};
`;
export const ImageContainer = styled.div`
  top: -100px;
  position: absolute;
  overflow: hidden;
  width: 100%;
`;
export const InnerContainer = styled.div`
  z-index: 10;
  width: 400px;
  mex-width: 400px;
  padding-bottom: 20px;
  text-align: center;
  margin: 0px auto;
  height: 600px;
  overflow: hidden;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 25px;
  background-color: ${colors.white};
`;
export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -10;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 40px;
  text-align: center;
  border-radius: 20px;
  padding: 0px 30px;
`;

export const TopTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Heading = styled.h1`
  font-size: 28px;
  line-height: 135%;
  font-weight: bolder;
  letter-spacing: 0px;
  color: ${colors.secondary04};
`;
export const Text = styled.p`
  font-size: 16px;
  line-height: 165%;
  letter-spacing: 0px;
  color: ${colors.secondary02};
`;

export const PlanContainer = styled.div`
  width: 100%;
  display: flex;
  background-color: ${colors.secondary06};
  padding: 24px 12px;
  border-radius: 11px;
  align-items: center;
  justify-content: space-between;
`;
export const LeftContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  background-color: transparent;
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
export const RightContainer = styled.p`
  color: ${colors.secondary05};
  font-size: 16px;
  font-weight: bold;
  line-height: 165%;
  display: flex;
  flex-direction: column;
  align-items: center;
  letter-spacing: 0px;
`;
export const PlanType = styled.p`
  font-size: 16px;
  line-height: 165%;
  font-weight: bold;
  letter-spacing: 0px;
  color: ${colors.secondary04};
`;
export const Button = styled.button`
  background-color: ${colors.secondary05};
  color: ${colors.white};
  font-size: 16px;
  line-height: auto;
  letter-spacing: 0px;
  font-weight: bold;
  height: 50px;
  border: none;
  border-radius: 11px;
`;

export const Footer = styled.p`
  font-size: 16px;
  line-height: 165%;
  letter-spacing: 0px;
  color: ${colors.secondary02};
  font-weight: bold;
`;
