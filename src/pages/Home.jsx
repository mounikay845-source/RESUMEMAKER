import React from 'react';
import Header from '../components/Header';
import HomeHeroBanner from '../components/HomeHeroBanner';
import CareerWorkflow from '../components/CareerWorkflow';
import FeatureCards from '../components/FeatureCards';
import CareerAssistantAndTips from '../components/CareerAssistantAndTips';
import HomeFooter from '../components/HomeFooter';

export default function Home() {
  return (
    <main className="home-page">
      <Header />
      <HomeHeroBanner />
      <CareerWorkflow />
      <FeatureCards />
      <CareerAssistantAndTips />
      <HomeFooter />
    </main>
  );
}
