import React from 'react'
import styled from 'styled-components'
import { useLocation } from 'react-router-dom'
import { BarChart2, Droplet, Repeat } from 'react-feather'
import { getSEOPage } from './metadata'

const Article = styled.article`
  width: min(100%, 1180px);
  margin: 16px auto 40px;
  padding: 48px;
  color: ${({ theme }) => theme.colors.text2};
  background: ${({ theme }) => theme.colors.bg1};
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 28px;

  @media (max-width: 640px) {
    padding: 28px 20px;
    margin: 16px auto 28px;
    border-radius: 20px;
  }
`

const ArticleHeader = styled.header`
  max-width: 760px;
  margin-bottom: 34px;
  padding-bottom: 28px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.bg3};

  h2 {
    margin: 0 0 12px;
    color: ${({ theme }) => theme.colors.text1};
    font-size: clamp(30px, 4vw, 46px);
    line-height: 1.05;
    letter-spacing: -0.045em;
  }

  p {
    max-width: 680px;
    margin: 0;
    color: ${({ theme }) => theme.colors.text2};
    font-size: 17px;
    line-height: 1.65;
  }

  @media (max-width: 640px) {
    margin-bottom: 22px;
    padding-bottom: 22px;

    p {
      font-size: 15px;
    }
  }
`

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

const SectionCard = styled.section`
  position: relative;
  min-height: 210px;
  overflow: hidden;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.bg3};
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.bg2};
  transition: transform 0.18s ease, border-color 0.18s ease;

  &::after {
    content: '';
    position: absolute;
    right: -38px;
    bottom: -38px;
    width: 90px;
    height: 90px;
    border: 1px solid ${({ theme }) => theme.colors.primary6};
    border-radius: 50%;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.primary3};
  }

  h3 {
    margin: 18px 0 10px;
    color: ${({ theme }) => theme.colors.text1};
    font-size: 18px;
    line-height: 1.25;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text2};
    font-size: 14px;
    line-height: 1.65;
  }

  @media (max-width: 960px) {
    min-height: 0;
  }

  @media (max-width: 640px) {
    padding: 20px;
  }
`

const SectionIcon = styled.div`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  color: ${({ theme }) => theme.colors.primary1};
  background: ${({ theme }) => theme.colors.primary6};
`

const SectionNumber = styled.span`
  position: absolute;
  top: 20px;
  right: 22px;
  color: ${({ theme }) => theme.colors.text4};
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
`

const sectionIcons = [Repeat, BarChart2, Droplet]

export default function SEOContent() {
  const { pathname } = useLocation()
  const page = getSEOPage(pathname)

  if (!page.heading || !page.intro || !page.sections?.length) return null

  return (
    <Article>
      <ArticleHeader>
        <h2>{page.heading}</h2>
        <p>{page.intro}</p>
      </ArticleHeader>
      <SectionGrid>
        {page.sections.map((section, index) => {
          const Icon = sectionIcons[index] ?? Repeat
          return (
            <SectionCard key={section.heading}>
              <SectionNumber>{String(index + 1).padStart(2, '0')}</SectionNumber>
              <SectionIcon>
                <Icon size={21} />
              </SectionIcon>
              <h3>{section.heading}</h3>
              <p>{section.text}</p>
            </SectionCard>
          )
        })}
      </SectionGrid>
    </Article>
  )
}
