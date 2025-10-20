import {
  ImageContainer,
  MainContainer,
  InnerContainer,
  TextContainer,
  TopTextContainer,
  Heading,
  Text,
  PlanContainer,
  LeftContainer,
  PlanType,
  Container,
  RightContainer,
  Button,
  Footer,
} from "./styles";
import Background from "../../assets/images/pattern-background-desktop.svg";
import Image from "../../assets/images/illustration-hero.svg";
import Music from "../../assets/images/icon-music.svg";
const Main = () => {
  return (
    <MainContainer>
      <ImageContainer>
        <Background />
      </ImageContainer>
      <InnerContainer>
        <Image />
        <TextContainer>
          <TopTextContainer>
            <Heading>Order Summary</Heading>
            <Text>
              You can now listen to millions of songs, audiobooks, and podcasts
              on any device anywhere you like!
            </Text>
            <PlanContainer>
              <LeftContainer>
                <Music />
                <Container>
                  <PlanType>Annual Plan</PlanType>
                  <Text>$59.99/year</Text>
                </Container>
              </LeftContainer>
              <RightContainer>Change</RightContainer>
            </PlanContainer>
          </TopTextContainer>
          <Button>Proceed to Payment</Button>
        </TextContainer>
        <Footer>Cancel order</Footer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
