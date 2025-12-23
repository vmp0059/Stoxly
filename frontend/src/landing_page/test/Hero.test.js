import React from 'react';

import {render,screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../home/Hero';

//Test suite
describe('Hero Component', ()=>{
    test('renders hero image',()=>{
        render(<Hero/>);
        const heroImage=screen.getByAltText("Hero IMG");//alt image
        expect(heroImage).toBeInTheDocument();//visisble on the screen
        expect(heroImage).toHaveAttribute("src","media/homeHero.png");
    });
});
