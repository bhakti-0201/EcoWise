import React from 'react'
import HeroSlider from '../components/HeroSlider/HeroSlider';
import Popular from '../components/Popular/Popular.jsx';
import Offers from '../components/Offers/Offers.jsx';
import NewCollections from '../components/NewCollections/NewCollections.jsx';
import NewsLetter from '../components/NewsLetter/NewsLetter.jsx';

const Shop = () => {
   
  return (
    <div>
      <HeroSlider/>
      <Popular/>
      <Offers/>
      <NewCollections/>
      <NewsLetter/>
  </div>
  )
}

export default Shop;