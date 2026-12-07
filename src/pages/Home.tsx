import styled from 'styled-components'
import { Link as RouterLink } from 'react-router-dom'
import { ArrowRight, BarChart2, Droplet, Repeat, Shield } from 'react-feather'
import BnbLogo from '../assets/images/binance-logo.png'

const CheeseLogo = '/images/chs-128px.png'

const HomePage = styled.main`
  width: min(100%, 1180px);
  margin: 12px auto 0;
  padding: 24px 32px 40px;
  color: ${({ theme }) => theme.colors.text1};

  @media (max-width: 640px) {
    margin-top: 0;
    padding: 18px 0 28px;
  }
`

const Hero = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.92fr);
  gap: 32px;
  align-items: center;
  min-height: 440px;
  overflow: hidden;
  padding: 56px;
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 28px;
  background:
    radial-gradient(circle at 92% 12%, ${({ theme }) => theme.colors.primary6}, transparent 28%),
    radial-gradient(circle at 8% 100%, ${({ theme }) => theme.colors.primary6}, transparent 30%),
    ${({ theme }) => theme.colors.bg1};

  &::after {
    content: '';
    position: absolute;
    right: -80px;
    bottom: -150px;
    width: 320px;
    height: 320px;
    border: 1px solid ${({ theme }) => theme.colors.primary6};
    border-radius: 50%;
  }

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 44px 36px;
  }

  @media (max-width: 640px) {
    gap: 28px;
    padding: 34px 20px 24px;
    border-radius: 20px;
  }
`

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
`

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  color: ${({ theme }) => theme.colors.primary1};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const EyebrowDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  box-shadow: 0 0 0 5px ${({ theme }) => theme.colors.primary6};
`

const Title = styled.h1`
  max-width: 640px;
  margin: 0;
  font-size: clamp(42px, 5.6vw, 68px);
  line-height: 0.98;
  letter-spacing: -0.055em;

  span {
    color: ${({ theme }) => theme.colors.primary1};
  }
`

const Intro = styled.p`
  max-width: 590px;
  margin: 22px 0 28px;
  color: ${({ theme }) => theme.colors.text2};
  font-size: 18px;
  line-height: 1.55;

  @media (max-width: 640px) {
    font-size: 16px;
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const ActionLink = styled(RouterLink)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 52px;
  padding: 0 22px;
  border: 1px solid ${({ theme }) => theme.colors.primary1};
  border-radius: 14px;
  color: ${({ theme }) => theme.colors.buttonText};
  background: ${({ theme }) => theme.colors.primary1};
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 10px 28px ${({ theme }) => theme.colors.primary6};
  transition: transform 0.18s ease, filter 0.18s ease;

  &:hover {
    filter: brightness(1.04);
    transform: translateY(-2px);
  }

  &:last-child {
    color: ${({ theme }) => theme.colors.primary1};
    background: transparent;
    box-shadow: none;
  }

  svg {
    transition: transform 0.18s ease;
  }

  &:hover svg {
    transform: translateX(3px);
  }

  @media (max-width: 420px) {
    width: 100%;
  }
`

const TradeCard = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 430px;
  justify-self: end;
  padding: 18px;
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 22px;
  background: ${({ theme }) => theme.colors.bg2};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.14);

  @media (max-width: 960px) {
    justify-self: center;
  }
`

const TradeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 4px 14px;
`

const TradeTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 15px;
  font-weight: 800;

  img {
    width: 24px;
    height: 24px;
  }
`

const NetworkBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: ${({ theme }) => theme.colors.text2};
  font-size: 12px;
  font-weight: 700;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #f0b90b;
  }
`

const TokenPanel = styled.div`
  padding: 16px;
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.bg1};
`

const TokenPanelLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  color: ${({ theme }) => theme.colors.text3};
  font-size: 12px;
`

const TokenRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const TokenName = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 800;

  img {
    width: 34px;
    height: 34px;
  }

  span {
    display: block;
  }

  small {
    display: block;
    margin-top: 2px;
    color: ${({ theme }) => theme.colors.text3};
    font-size: 11px;
    font-weight: 600;
  }
`

const TokenAmount = styled.div`
  color: ${({ theme }) => theme.colors.text3};
  font-size: 24px;
  font-weight: 700;
`

const SwapDivider = styled.div`
  display: flex;
  align-items: center;
  height: 30px;
  margin: -1px 0;
  padding-left: 50%;

  span {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    margin-left: -17px;
    border: 5px solid ${({ theme }) => theme.colors.bg2};
    border-radius: 12px;
    color: ${({ theme }) => theme.colors.primary1};
    background: ${({ theme }) => theme.colors.bg1};
  }
`

const TradeButton = styled(RouterLink)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 48px;
  margin-top: 14px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.buttonText};
  background: ${({ theme }) => theme.colors.primary1};
  font-weight: 800;
  text-decoration: none;
`

const FeatureGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`

const FeatureLink = styled(RouterLink)`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-height: 136px;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 18px;
  color: ${({ theme }) => theme.colors.text1};
  background: ${({ theme }) => theme.colors.bg1};
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary3};
    background: ${({ theme }) => theme.colors.bg2};
    transform: translateY(-3px);
  }
`

const FeatureIcon = styled.div`
  display: grid;
  flex: 0 0 42px;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.primary1};
  background: ${({ theme }) => theme.colors.primary6};
`

const FeatureCopy = styled.div`
  h2 {
    margin: 1px 0 6px;
    font-size: 15px;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text2};
    font-size: 13px;
    line-height: 1.45;
  }
`

export default function Home() {
  return (
    <HomePage>
      <Hero>
        <HeroCopy>
          <Eyebrow>
            <EyebrowDot />
            BNB Smart Chain
          </Eyebrow>
          <Title>
            CheeseSwap.<span> Your on-chain exchange.</span>
          </Title>
          <Intro>
            Swap tokens, provide liquidity, and explore activity across a fast, connected decentralized
            trading ecosystem.
          </Intro>
          <Actions>
            <ActionLink to="/swap">
              Start swapping
              <ArrowRight size={18} />
            </ActionLink>
            <ActionLink to="/analytics/home">Explore analytics</ActionLink>
          </Actions>
        </HeroCopy>

        <TradeCard aria-label="CheeseSwap trade preview">
          <TradeHeader>
            <TradeTitle>
              <img src={CheeseLogo} alt="" />
              Swap
            </TradeTitle>
            <NetworkBadge>
              <span />
              BSC
            </NetworkBadge>
          </TradeHeader>

          <TokenPanel>
            <TokenPanelLabel>
              <span>You pay</span>
              <span>BNB</span>
            </TokenPanelLabel>
            <TokenRow>
              <TokenName>
                <img src={BnbLogo} alt="" />
                <span>
                  BNB
                  <small>BNB Chain</small>
                </span>
              </TokenName>
              <TokenAmount>—</TokenAmount>
            </TokenRow>
          </TokenPanel>

          <SwapDivider>
            <span>
              <Repeat size={16} />
            </span>
          </SwapDivider>

          <TokenPanel>
            <TokenPanelLabel>
              <span>You receive</span>
              <span>CHS</span>
            </TokenPanelLabel>
            <TokenRow>
              <TokenName>
                <img src={CheeseLogo} alt="" />
                <span>
                  CHS
                  <small>CheeseSwap</small>
                </span>
              </TokenName>
              <TokenAmount>—</TokenAmount>
            </TokenRow>
          </TokenPanel>

          <TradeButton to="/swap">Open swap</TradeButton>
        </TradeCard>
      </Hero>

      <FeatureGrid>
        <FeatureLink to="/swap">
          <FeatureIcon>
            <Repeat size={20} />
          </FeatureIcon>
          <FeatureCopy>
            <h2>Swap tokens</h2>
            <p>Trade directly from your wallet with an AMM-powered exchange.</p>
          </FeatureCopy>
        </FeatureLink>

        <FeatureLink to="/pool">
          <FeatureIcon>
            <Droplet size={20} />
          </FeatureIcon>
          <FeatureCopy>
            <h2>Liquidity pools</h2>
            <p>Create positions and contribute to decentralized liquidity.</p>
          </FeatureCopy>
        </FeatureLink>

        <FeatureLink to="/analytics/home">
          <FeatureIcon>
            <BarChart2 size={20} />
          </FeatureIcon>
          <FeatureCopy>
            <h2>Market analytics</h2>
            <p>Explore tokens, pairs, accounts, and protocol activity.</p>
          </FeatureCopy>
        </FeatureLink>

        <FeatureLink to="/recover">
          <FeatureIcon>
            <Shield size={20} />
          </FeatureIcon>
          <FeatureCopy>
            <h2>Recover liquidity</h2>
            <p>Access your LP tokens directly without relying on the front end.</p>
          </FeatureCopy>
        </FeatureLink>
      </FeatureGrid>
    </HomePage>
  )
}
